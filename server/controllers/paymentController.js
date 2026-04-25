const stripe = require('stripe');

/**
 * @desc    Create Stripe PaymentIntent
 * @route   POST /api/payment/create-intent
 * @access  Private
 */
const createPaymentIntent = async (req, res, next) => {
  try {
    const stripeInstance = stripe(process.env.STRIPE_SECRET_KEY);
    const { amount, orderId } = req.body;

    // Amount should be in cents
    const paymentIntent = await stripeInstance.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'usd',
      automatic_payment_methods: { enabled: true },
      metadata: {
        orderId: orderId,
        userId: req.user._id.toString()
      }
    });

    res.json({
      success: true,
      clientSecret: paymentIntent.client_secret
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Stripe webhook handler
 * @route   POST /api/payment/webhook
 * @access  Public (verified by Stripe signature)
 */
const handleWebhook = async (req, res, next) => {
  const sig = req.headers['stripe-signature'];
  const Order = require('../models/Order');

  try {
    const stripeInstance = stripe(process.env.STRIPE_SECRET_KEY);
    const event = stripeInstance.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    // Handle successful payment
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      const orderId = paymentIntent.metadata.orderId;

      if (orderId) {
        await Order.findByIdAndUpdate(orderId, {
          isPaid: true,
          paidAt: Date.now(),
          paymentResult: {
            id: paymentIntent.id,
            status: 'completed',
            email: paymentIntent.receipt_email || ''
          },
          stripePaymentIntentId: paymentIntent.id
        });
      }
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error.message);
    res.status(400).json({ error: 'Webhook signature verification failed' });
  }
};

module.exports = { createPaymentIntent, handleWebhook };
