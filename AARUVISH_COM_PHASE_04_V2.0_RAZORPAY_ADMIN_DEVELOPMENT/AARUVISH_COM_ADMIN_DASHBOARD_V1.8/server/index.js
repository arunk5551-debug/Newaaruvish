
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { createClient } from '@supabase/supabase-js';
import Razorpay from 'razorpay';
import crypto from 'node:crypto';

const app = express();
const port = Number(process.env.PORT || 4000);

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS || 'http://localhost:5173'
).split(',').map(x => x.trim());

app.use(helmet());

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Origin not allowed'));
  }
}));

const jsonParser = express.json({ limit: '100kb' });

const supabase =
  process.env.SUPABASE_URL &&
  process.env.SUPABASE_SERVICE_ROLE_KEY
    ? createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY,
        { auth: { persistSession: false } }
      )
    : null;

const razorpay =
  process.env.RAZORPAY_KEY_ID &&
  process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET
      })
    : null;

const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false
});

// --------------------------------------------------
// SUPER ADMIN AUTHENTICATION
// --------------------------------------------------

const adminAuth = (req, res, next) => {
  const configuredToken = process.env.ADMIN_API_TOKEN || '';

  const suppliedToken = (
    req.headers.authorization || ''
  ).replace(/^Bearer\s+/i, '');

  if (!configuredToken || !suppliedToken) {
    return res.status(401).json({
      error: 'Unauthorized'
    });
  }

  const expected = Buffer.from(configuredToken, 'utf8');
  const actual = Buffer.from(suppliedToken, 'utf8');

  if (expected.length !== actual.length) {
    return res.status(401).json({
      error: 'Unauthorized'
    });
  }

  if (!crypto.timingSafeEqual(actual, expected)) {
    return res.status(401).json({
      error: 'Unauthorized'
    });
  }

  next();
};

// --------------------------------------------------
// DATABASE CONFIGURATION CHECK
// --------------------------------------------------

const dbRequired = (req, res, next) => {
  if (!supabase) {
    return res.status(503).json({
      error: 'Database is not configured.'
    });
  }

  next();
};

// --------------------------------------------------
// HEALTH CHECK
// --------------------------------------------------

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    database: !!supabase,
    payments: !!razorpay,
    environment: process.env.NODE_ENV || 'development'
  });
});

// --------------------------------------------------
// CUSTOMER ENQUIRY SUBMISSION
// --------------------------------------------------

app.post(
  '/api/enquiries',
  publicLimiter,
  jsonParser,
  dbRequired,
  async (req, res) => {
    try {
      const b = req.body || {};

      const required = [
        'initiativeId',
        'item',
        'name',
        'phone'
      ];

      for (const field of required) {
        if (!String(b[field] || '').trim()) {
          return res.status(400).json({
            error: `${field} is required`
          });
        }
      }

      const allowedInitiatives = [
        'soil-to-soul',
        'mushroom-mantra',
        'harvest-to-heritage',
        'wisdom-to-wings',
        'earth-to-essence'
      ];

      if (!allowedInitiatives.includes(b.initiativeId)) {
        return res.status(400).json({
          error: 'Invalid initiative'
        });
      }

      const reference =
        `AAR-${Date.now()}-${crypto.randomBytes(3)
          .toString('hex')
          .toUpperCase()}`;

      const row = {
        reference,
        initiative_id: b.initiativeId,
        initiative_name: b.initiativeName || null,
        item: b.item,
        name: b.name,
        phone: b.phone,
        email: b.email || null,
        delivery_address: b.place || null,
        pack: b.pack || null,
        quantity: Number(b.quantity || 1),
        unit: b.unit || null,
        mode: b.mode || null,
        customer_type: b.customerType || null,
        note: b.note || null,
        status: 'quotation_requested',
        created_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('enquiries')
        .insert(row);

      if (error) {
        console.error(
          'SUPABASE ENQUIRY INSERT ERROR:',
          error
        );

        return res.status(500).json({
          error: 'Could not save enquiry'
        });
      }

      console.log('Enquiry successfully saved:', reference);

      return res.status(201).json({
        ok: true,
        reference,
        message: 'Enquiry received'
      });

    } catch (error) {
      console.error(
        'ENQUIRY SERVER ERROR:',
        error
      );

      return res.status(500).json({
        error: 'Could not save enquiry'
      });
    }
  }
);

// --------------------------------------------------
// SUPER ADMIN - LOAD ENQUIRIES
// --------------------------------------------------

app.get(
  '/api/admin/enquiries',
  adminAuth,
  dbRequired,
  async (req, res) => {
    try {
      console.log('Admin enquiry request received.');

      const { data, error } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', {
          ascending: false
        })
        .limit(500);

      if (error) {
        console.error(
          'SUPABASE ADMIN ENQUIRIES ERROR:',
          error
        );

        return res.status(500).json({
          error: 'Could not load enquiries'
        });
      }

      console.log(
        'Admin enquiries loaded:',
        data.length
      );

      return res.json({
        data
      });

    } catch (error) {
      console.error(
        'ADMIN ENQUIRIES SERVER ERROR:',
        error
      );

      return res.status(500).json({
        error: 'Internal server error'
      });
    }
  }
);

// --------------------------------------------------
// SUPER ADMIN - UPDATE ENQUIRY STATUS
// --------------------------------------------------

app.patch(
  '/api/admin/enquiries/:id/status',
  adminAuth,
  dbRequired,
  jsonParser,
  async (req, res) => {
    try {
      const allowedStatuses = [
        'new',
        'quotation_requested',
        'quotation_sent',
        'quotation_approved',
        'payment_pending',
        'paid',
        'processing',
        'dispatched',
        'completed',
        'closed'
      ];

      if (!allowedStatuses.includes(req.body.status)) {
        return res.status(400).json({
          error: 'Invalid status'
        });
      }

      const { data, error } = await supabase
        .from('enquiries')
        .update({
          status: req.body.status,
          updated_at: new Date().toISOString()
        })
        .eq('id', req.params.id)
        .select()
        .single();

      if (error) {
        console.error(
          'SUPABASE ENQUIRY UPDATE ERROR:',
          error
        );

        return res.status(500).json({
          error: 'Could not update status'
        });
      }

      return res.json({
        data
      });

    } catch (error) {
      console.error(
        'ENQUIRY STATUS SERVER ERROR:',
        error
      );

      return res.status(500).json({
        error: 'Could not update enquiry status'
      });
    }
  }
);

// --------------------------------------------------
// RAZORPAY - CREATE PAYMENT ORDER
// --------------------------------------------------

// This route is retained from the previous prototype.
// It requires schema alignment before payment testing.

app.post(
  '/api/payments/create-order',
  publicLimiter,
  jsonParser,
  dbRequired,
  async (req, res) => {
    try {
      if (!razorpay) {
        return res.status(503).json({
          error: 'Razorpay credentials are not configured'
        });
      }

      const { reference } = req.body || {};

      if (!reference) {
        return res.status(400).json({
          error: 'reference is required'
        });
      }

      const { data: enquiry, error } = await supabase
        .from('enquiries')
        .select('id,reference,status,approved_total_paise')
        .eq('reference', reference)
        .single();

      if (error || !enquiry) {
        console.error('PAYMENT ENQUIRY LOOKUP ERROR:', error);

        return res.status(404).json({
          error: 'Enquiry not found'
        });
      }

      if (
        !['quotation_approved', 'payment_pending'].includes(
          enquiry.status
        ) ||
        !Number.isInteger(enquiry.approved_total_paise) ||
        enquiry.approved_total_paise < 100
      ) {
        return res.status(409).json({
          error: 'Quotation is not approved with a valid total'
        });
      }

      const order = await razorpay.orders.create({
        amount: enquiry.approved_total_paise,
        currency: 'INR',
        receipt: reference,
        notes: {
          aარuvish_reference: reference
        }
      });

      const { error: paymentError } = await supabase
        .from('payments')
        .insert({
          enquiry_id: enquiry.id,
          provider: 'razorpay',
          provider_order_id: order.id,
          amount_paise: order.amount,
          currency: 'INR',
          status: 'created'
        });

      if (paymentError) {
        console.error(
          'PAYMENT DATABASE INSERT ERROR:',
          paymentError
        );

        return res.status(500).json({
          error: 'Payment record could not be saved'
        });
      }

      return res.status(201).json({
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        keyId: process.env.RAZORPAY_KEY_ID
      });

    } catch (error) {
      console.error(
        'RAZORPAY ORDER CREATION ERROR:',
        error
      );

      return res.status(500).json({
        error: 'Could not create payment order'
      });
    }
  }
);

// --------------------------------------------------
// RAZORPAY - VERIFY PAYMENT
// --------------------------------------------------

app.post(
  '/api/payments/verify',
  jsonParser,
  dbRequired,
  async (req, res) => {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      } = req.body || {};

      if (
        !razorpay ||
        !razorpay_order_id ||
        !razorpay_payment_id ||
        !razorpay_signature
      ) {
        return res.status(400).json({
          error: 'Missing payment verification fields'
        });
      }

      const expected = crypto
        .createHmac(
          'sha256',
          process.env.RAZORPAY_KEY_SECRET
        )
        .update(
          `${razorpay_order_id}|${razorpay_payment_id}`
        )
        .digest('hex');

      const a = Buffer.from(expected);
      const b = Buffer.from(razorpay_signature);

      if (
        a.length !== b.length ||
        !crypto.timingSafeEqual(a, b)
      ) {
        return res.status(400).json({
          error: 'Invalid payment signature'
        });
      }

      const payment = await razorpay.payments.fetch(
        razorpay_payment_id
      );

      if (
        payment.order_id !== razorpay_order_id ||
        payment.status !== 'captured'
      ) {
        return res.status(409).json({
          error: 'Payment is not captured'
        });
      }

      const { error } = await supabase
        .from('payments')
        .update({
          provider_payment_id: razorpay_payment_id,
          status: 'captured',
          verified_at: new Date().toISOString()
        })
        .eq('provider_order_id', razorpay_order_id);

      if (error) {
        console.error(
          'PAYMENT VERIFICATION DATABASE ERROR:',
          error
        );

        throw error;
      }

      return res.json({
        ok: true,
        status: 'captured'
      });

    } catch (error) {
      console.error(
        'PAYMENT VERIFICATION ERROR:',
        error
      );

      return res.status(500).json({
        error: 'Payment verification failed'
      });
    }
  }
);

// --------------------------------------------------
// RAZORPAY WEBHOOK
// --------------------------------------------------

app.post(
  '/api/payments/webhook',
  express.raw({
    type: 'application/json'
  }),
  async (req, res) => {
    try {
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
      const signature =
        req.headers['x-razorpay-signature'];

      if (!secret || !signature) {
        return res.status(400).send(
          'Webhook not configured'
        );
      }

      const expected = crypto
        .createHmac('sha256', secret)
        .update(req.body)
        .digest('hex');

      const a = Buffer.from(expected);
      const b = Buffer.from(signature);

      if (
        a.length !== b.length ||
        !crypto.timingSafeEqual(a, b)
      ) {
        return res.status(400).send(
          'Invalid signature'
        );
      }

      const event = JSON.parse(
        req.body.toString()
      );

      if (
        event.event === 'payment.captured' ||
        event.event === 'order.paid'
      ) {
        const payment =
          event.payload?.payment?.entity;

        if (payment?.order_id) {
          const { error } = await supabase
            .from('payments')
            .update({
              provider_payment_id: payment.id,
              status: 'captured',
              verified_at: new Date().toISOString()
            })
            .eq(
              'provider_order_id',
              payment.order_id
            );

          if (error) {
            console.error(
              'WEBHOOK DATABASE UPDATE ERROR:',
              error
            );

            throw error;
          }
        }
      }

      return res.json({
        received: true
      });

    } catch (error) {
      console.error(
        'RAZORPAY WEBHOOK ERROR:',
        error
      );

      return res.status(500).send(
        'Webhook processing failed'
      );
    }
  }
);

// --------------------------------------------------
// SERVER START
// --------------------------------------------------

app.listen(port, () => {
  console.log(
    `AARUVISH API listening on ${port}`
  );

  console.log(
    'Supabase configured:',
    !!supabase
  );

  console.log(
    'Razorpay configured:',
    !!razorpay
  );
});
