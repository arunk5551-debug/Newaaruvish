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

const jsonParser = express.json({ limit: '100kb' });

const publicLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false
});

// SUPER ADMIN AUTHENTICATION

const adminAuth = (req, res, next) => {
  const configuredToken = process.env.ADMIN_API_TOKEN || '';

  const suppliedToken = (
    req.headers.authorization || ''
  ).replace(/^Bearer\s+/i, '');

  if (!configuredToken || !suppliedToken) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const expected = Buffer.from(configuredToken, 'utf8');
  const actual = Buffer.from(suppliedToken, 'utf8');

  if (
    expected.length !== actual.length ||
    !crypto.timingSafeEqual(actual, expected)
  ) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  next();
};

const dbRequired = (req, res, next) => {
  if (!supabase) {
    return res.status(503).json({
      error: 'Database is not configured.'
    });
  }
  next();
};

const admin = [adminAuth, dbRequired];

const allowedInitiatives = [
  'soil-to-soul',
  'mushroom-mantra',
  'harvest-to-heritage',
  'wisdom-to-wings',
  'earth-to-essence'
];

const enquiryStatuses = [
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

const makeReference = prefix =>
  `${prefix}-${Date.now()}-${crypto.randomBytes(3)
    .toString('hex').toUpperCase()}`;

// HEALTH CHECK

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    database: Boolean(supabase),
    payments: Boolean(razorpay),
    environment: process.env.NODE_ENV || 'development'
  });
});

// CUSTOMER ENQUIRY SUBMISSION

app.post(
  '/api/enquiries',
  publicLimiter,
  jsonParser,
  dbRequired,
  async (req, res) => {
    try {
      const b = req.body || {};

      for (const field of [
        'initiativeId',
        'item',
        'name',
        'phone'
      ]) {
        if (!String(b[field] || '').trim()) {
          return res.status(400).json({
            error: `${field} is required`
          });
        }
      }

      if (!allowedInitiatives.includes(b.initiativeId)) {
        return res.status(400).json({
          error: 'Invalid initiative'
        });
      }

      const quantity = Number(b.quantity || 1);

      if (!Number.isFinite(quantity) || quantity <= 0) {
        return res.status(400).json({
          error: 'Invalid quantity'
        });
      }

      const reference = makeReference('AAR');

      const row = {
        reference,
        initiative_id: b.initiativeId,
        initiative_name: b.initiativeName || null,
        item: String(b.item).trim(),
        name: String(b.name).trim(),
        phone: String(b.phone).trim(),
        email: b.email || null,
        delivery_address: b.place || null,
        pack: b.pack || null,
        quantity,
        unit: b.unit || null,
        mode: b.mode || null,
        customer_type: b.customerType || null,
        note: b.note || null,
        status: 'quotation_requested'
      };

      const { error } = await supabase
        .from('enquiries')
        .insert(row);

      if (error) {
        console.error('ENQUIRY INSERT ERROR:', error);
        return res.status(500).json({
          error: 'Could not save enquiry'
        });
      }

      return res.status(201).json({
        ok: true,
        reference,
        message: 'Enquiry received'
      });

    } catch (error) {
      console.error('ENQUIRY ERROR:', error);
      return res.status(500).json({
        error: 'Could not save enquiry'
      });
    }
  }
);

// ADMIN - LOAD ENQUIRIES

app.get('/api/admin/enquiries', ...admin, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500);

    if (error) throw error;

    return res.json({ data });

  } catch (error) {
    console.error('LOAD ENQUIRIES ERROR:', error);
    return res.status(500).json({
      error: 'Could not load enquiries'
    });
  }
});

// ADMIN - UPDATE ENQUIRY STATUS

app.patch(
  '/api/admin/enquiries/:id/status',
  ...admin,
  jsonParser,
  async (req, res) => {
    try {
      const status = req.body?.status;

      if (!enquiryStatuses.includes(status)) {
        return res.status(400).json({
          error: 'Invalid enquiry status'
        });
      }

      const { data, error } = await supabase
        .from('enquiries')
        .update({
          status,
          updated_at: new Date().toISOString()
        })
        .eq('id', req.params.id)
        .select()
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        return res.status(404).json({
          error: 'Enquiry not found'
        });
      }

      return res.json({ data });

    } catch (error) {
      console.error('UPDATE ENQUIRY ERROR:', error);
      return res.status(500).json({
        error: 'Could not update enquiry'
      });
    }
  }
);
// ==================================================
// PART 2 - QUOTATIONS AND ORDERS
// ==================================================

// ADMIN - CREATE QUOTATION

app.post(
  '/api/admin/quotations',
  ...admin,
  jsonParser,
  async (req, res) => {
    try {
      const b = req.body || {};

      if (!b.enquiryId || !Array.isArray(b.items) || !b.items.length) {
        return res.status(400).json({
          error: 'Enquiry ID and quotation items are required'
        });
      }

      const { data: enquiry, error: enquiryError } = await supabase
        .from('enquiries')
        .select('id,reference')
        .eq('id', b.enquiryId)
        .maybeSingle();

      if (enquiryError) throw enquiryError;

      if (!enquiry) {
        return res.status(404).json({
          error: 'Enquiry not found'
        });
      }

      const items = [];

      for (const item of b.items) {
        const quantity = Number(item.quantity);
        const unitPrice = Number(item.unitPricePaise);

        if (
          !String(item.description || '').trim() ||
          !Number.isFinite(quantity) ||
          quantity <= 0 ||
          !Number.isSafeInteger(unitPrice) ||
          unitPrice < 0
        ) {
          return res.status(400).json({
            error: 'Invalid quotation item details'
          });
        }

        const lineTotal = Math.round(quantity * unitPrice);

        if (!Number.isSafeInteger(lineTotal)) {
          return res.status(400).json({
            error: 'Quotation item total is invalid'
          });
        }

        items.push({
          product_id: item.productId || null,
          description: String(item.description).trim(),
          quantity,
          unit: item.unit || null,
          unit_price_paise: unitPrice,
          line_total_paise: lineTotal
        });
      }

      const subtotal = items.reduce(
        (sum, item) => sum + item.line_total_paise,
        0
      );

      const delivery = Number(b.deliveryPaise ?? 0);
      const discount = Number(b.discountPaise ?? 0);

      if (
        !Number.isSafeInteger(delivery) ||
        delivery < 0 ||
        !Number.isSafeInteger(discount) ||
        discount < 0
      ) {
        return res.status(400).json({
          error: 'Invalid delivery or discount amount'
        });
      }

      const total = subtotal + delivery - discount;

      if (!Number.isSafeInteger(total) || total < 0) {
        return res.status(400).json({
          error: 'Invalid quotation total'
        });
      }

      const reference = makeReference('QUO');

      const { data: quotation, error: quotationError } = await supabase
        .from('quotations')
        .insert({
          reference,
          enquiry_id: enquiry.id,
          status: 'draft',
          subtotal_paise: subtotal,
          delivery_paise: delivery,
          discount_paise: discount,
          total_paise: total,
          valid_until: b.validUntil || null,
          notes: b.notes || null
        })
        .select()
        .single();

      if (quotationError) throw quotationError;

      const itemRows = items.map(item => ({
        ...item,
        quotation_id: quotation.id
      }));

      const { error: itemError } = await supabase
        .from('quotation_items')
        .insert(itemRows);

      if (itemError) {
        console.error('QUOTATION ITEM INSERT ERROR:', itemError);

        await supabase
          .from('quotations')
          .delete()
          .eq('id', quotation.id);

        throw itemError;
      }

      return res.status(201).json({
        data: quotation,
        items: itemRows
      });

    } catch (error) {
      console.error('CREATE QUOTATION ERROR:', error);

      return res.status(500).json({
        error: 'Could not create quotation'
      });
    }
  }
);

// ADMIN - LOAD QUOTATIONS

app.get(
  '/api/admin/quotations',
  ...admin,
  async (req, res) => {
    try {
      const { data, error } = await supabase
        .from('quotations')
        .select('*, quotation_items(*)')
        .order('created_at', { ascending: false })
        .limit(500);

      if (error) throw error;

      return res.json({ data });

    } catch (error) {
      console.error('LOAD QUOTATIONS ERROR:', error);

      return res.status(500).json({
        error: 'Could not load quotations'
      });
    }
  }
);

// ADMIN - UPDATE QUOTATION STATUS

app.patch(
  '/api/admin/quotations/:id/status',
  ...admin,
  jsonParser,
  async (req, res) => {
    try {
      const allowedStatuses = [
        'draft',
        'sent',
        'accepted',
        'rejected',
        'expired'
      ];

      const status = req.body?.status;

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          error: 'Invalid quotation status'
        });
      }

      const update = {
        status,
        updated_at: new Date().toISOString()
      };

      if (status === 'accepted') {
        update.accepted_at = new Date().toISOString();
      }

      const { data, error } = await supabase
        .from('quotations')
        .update(update)
        .eq('id', req.params.id)
        .select()
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        return res.status(404).json({
          error: 'Quotation not found'
        });
      }

      const enquiryStatus =
        status === 'accepted'
          ? 'quotation_approved'
          : status === 'sent'
            ? 'quotation_sent'
            : null;

      if (enquiryStatus) {
        const { error: enquiryError } = await supabase
          .from('enquiries')
          .update({
            status: enquiryStatus,
            updated_at: new Date().toISOString()
          })
          .eq('id', data.enquiry_id);

        if (enquiryError) {
          console.error('ENQUIRY STATUS UPDATE ERROR:', enquiryError);
        }
      }

      return res.json({ data });

    } catch (error) {
      console.error('UPDATE QUOTATION ERROR:', error);

      return res.status(500).json({
        error: 'Could not update quotation'
      });
    }
  }
);

// ADMIN - LOAD ORDERS

app.get(
  '/api/admin/orders',
  ...admin,
  async (req, res) => {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*, quotations(reference,total_paise,enquiry_id), payments(*)')
        .order('created_at', { ascending: false })
        .limit(500);

      if (error) throw error;

      return res.json({ data });

    } catch (error) {
      console.error('LOAD ORDERS ERROR:', error);

      return res.status(500).json({
        error: 'Could not load orders'
      });
    }
  }
);

// ADMIN - CREATE ORDER FROM ACCEPTED QUOTATION

app.post(
  '/api/admin/orders',
  ...admin,
  jsonParser,
  async (req, res) => {
    try {
      const quotationId = req.body?.quotationId;

      if (!quotationId) {
        return res.status(400).json({
          error: 'Quotation ID is required'
        });
      }

      const { data: quotation, error: quotationError } = await supabase
        .from('quotations')
        .select('id,status')
        .eq('id', quotationId)
        .maybeSingle();

      if (quotationError) throw quotationError;

      if (!quotation) {
        return res.status(404).json({
          error: 'Quotation not found'
        });
      }

      if (quotation.status !== 'accepted') {
        return res.status(409).json({
          error: 'Only accepted quotations can become orders'
        });
      }

      const { data, error } = await supabase
        .from('orders')
        .insert({
          reference: makeReference('ORD'),
          quotation_id: quotation.id,
          status: 'confirmed',
          payment_status: 'pending',
          admin_notes: req.body?.adminNotes || null
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505') {
          return res.status(409).json({
            error: 'An order already exists for this quotation'
          });
        }

        throw error;
      }

      return res.status(201).json({ data });

    } catch (error) {
      console.error('CREATE ORDER ERROR:', error);

      return res.status(500).json({
        error: 'Could not create order'
      });
    }
  }
);
// ==================================================
// PART 3 - RAZORPAY PAYMENTS AND WEBHOOK
// ==================================================

// CREATE RAZORPAY PAYMENT ORDER

app.post(
  '/api/payments/create-order',
  publicLimiter,
  jsonParser,
  dbRequired,
  async (req, res) => {
    try {
      if (!razorpay) {
        return res.status(503).json({
          error: 'Razorpay is not configured'
        });
      }

      const reference = String(
        req.body?.quotationReference || ''
      ).trim();

      if (!reference) {
        return res.status(400).json({
          error: 'Quotation reference is required'
        });
      }

      const { data: quotation, error } = await supabase
        .from('quotations')
        .select('id,reference,status,total_paise')
        .eq('reference', reference)
        .maybeSingle();

      if (error) throw error;

      if (!quotation) {
        return res.status(404).json({
          error: 'Quotation not found'
        });
      }

      if (
        quotation.status !== 'accepted' ||
        !Number.isSafeInteger(quotation.total_paise) ||
        quotation.total_paise < 100
      ) {
        return res.status(409).json({
          error: 'Quotation is not accepted or payment amount is invalid'
        });
      }

      let { data: order, error: orderError } = await supabase
        .from('orders')
        .select('id,reference,payment_status')
        .eq('quotation_id', quotation.id)
        .maybeSingle();

      if (orderError) throw orderError;

      if (!order) {
        const created = await supabase
          .from('orders')
          .insert({
            reference: makeReference('ORD'),
            quotation_id: quotation.id,
            status: 'confirmed',
            payment_status: 'pending'
          })
          .select('id,reference,payment_status')
          .single();

        if (created.error) throw created.error;
        order = created.data;
      }

      if (order.payment_status === 'paid') {
        return res.status(409).json({
          error: 'Order is already paid'
        });
      }

      const razorpayOrder = await razorpay.orders.create({
        amount: quotation.total_paise,
        currency: 'INR',
        receipt: order.reference,
        notes: {
          aaruvish_quotation_reference: quotation.reference,
          aaruvish_order_reference: order.reference
        }
      });

      const { error: paymentError } = await supabase
        .from('payments')
        .insert({
          order_id: order.id,
          quotation_id: quotation.id,
          provider: 'razorpay',
          provider_order_id: razorpayOrder.id,
          amount_paise: razorpayOrder.amount,
          currency: 'INR',
          status: 'created'
        });

      if (paymentError) throw paymentError;

      return res.status(201).json({
        orderId: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        keyId: process.env.RAZORPAY_KEY_ID
      });

    } catch (error) {
      console.error('RAZORPAY CREATE ORDER ERROR:', error);

      return res.status(500).json({
        error: 'Could not create payment order'
      });
    }
  }
);

// VERIFY RAZORPAY PAYMENT

app.post(
  '/api/payments/verify',
  publicLimiter,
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
          error: 'Missing payment verification details'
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
        .digest();

      const supplied = Buffer.from(
        String(razorpay_signature),
        'hex'
      );

      if (
        expected.length !== supplied.length ||
        !crypto.timingSafeEqual(expected, supplied)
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

      const { data: paymentRecord, error } = await supabase
        .from('payments')
        .select('id,order_id,amount_paise')
        .eq('provider_order_id', razorpay_order_id)
        .maybeSingle();

      if (error) throw error;

      if (!paymentRecord) {
        return res.status(404).json({
          error: 'Payment record not found'
        });
      }

      if (payment.amount !== paymentRecord.amount_paise) {
        return res.status(409).json({
          error: 'Payment amount mismatch'
        });
      }

      const { error: updateError } = await supabase
        .from('payments')
        .update({
          provider_payment_id: razorpay_payment_id,
          status: 'captured',
          method: payment.method || null,
          verified_at: new Date().toISOString()
        })
        .eq('id', paymentRecord.id);

      if (updateError) throw updateError;

      const { error: orderError } = await supabase
        .from('orders')
        .update({
          payment_status: 'paid',
          updated_at: new Date().toISOString()
        })
        .eq('id', paymentRecord.order_id);

      if (orderError) throw orderError;

      return res.json({
        ok: true,
        status: 'captured'
      });

    } catch (error) {
      console.error('PAYMENT VERIFICATION ERROR:', error);

      return res.status(500).json({
        error: 'Payment verification failed'
      });
    }
  }
);

// RAZORPAY WEBHOOK

app.post(
  '/api/payments/webhook',
  express.raw({
    type: 'application/json',
    limit: '100kb'
  }),
  dbRequired,
  async (req, res) => {
    try {
      const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
      const signature =
        req.headers['x-razorpay-signature'];
      const eventId =
        req.headers['x-razorpay-event-id'];

      if (!secret || !signature || !eventId) {
        return res.status(400).send(
          'Webhook configuration missing'
        );
      }

      const expected = crypto
        .createHmac('sha256', secret)
        .update(req.body)
        .digest();

      const supplied = Buffer.from(
        String(signature),
        'hex'
      );

      if (
        expected.length !== supplied.length ||
        !crypto.timingSafeEqual(expected, supplied)
      ) {
        return res.status(400).send(
          'Invalid webhook signature'
        );
      }

      const event = JSON.parse(
        req.body.toString('utf8')
      );

      if (!event.event) {
        return res.status(400).send(
          'Invalid webhook event'
        );
      }

      const { error: eventError } = await supabase
        .from('razorpay_webhook_events')
        .insert({
          event_id: String(eventId),
          event_type: String(event.event),
          processed_at: new Date().toISOString()
        });

      if (eventError) {
        if (eventError.code === '23505') {
          return res.json({
            received: true,
            duplicate: true
          });
        }

        throw eventError;
      }

      if (event.event === 'payment.captured') {
        const payment =
          event.payload?.payment?.entity;

        if (payment?.order_id) {
          const { data: paymentRecord, error } = await supabase
            .from('payments')
            .select('id,order_id,amount_paise')
            .eq('provider_order_id', payment.order_id)
            .maybeSingle();

          if (error) throw error;

          if (
            paymentRecord &&
            payment.amount === paymentRecord.amount_paise
          ) {
            const { error: updateError } = await supabase
              .from('payments')
              .update({
                provider_payment_id: payment.id,
                status: 'captured',
                method: payment.method || null,
                verified_at: new Date().toISOString()
              })
              .eq('id', paymentRecord.id);

            if (updateError) throw updateError;

            const { error: orderError } = await supabase
              .from('orders')
              .update({
                payment_status: 'paid',
                updated_at: new Date().toISOString()
              })
              .eq('id', paymentRecord.order_id);

            if (orderError) throw orderError;
          }
        }
      }

      return res.json({
        received: true
      });

    } catch (error) {
      console.error('RAZORPAY WEBHOOK ERROR:', error);

      return res.status(500).send(
        'Webhook processing failed'
      );
    }
  }
);

// ==================================================
// SERVER START
// ==================================================

app.listen(port, () => {
  console.log(`AARUVISH API listening on ${port}`);
  console.log('Supabase configured:', Boolean(supabase));
  console.log('Razorpay configured:', Boolean(razorpay));
});