import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { stripe } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    console.log('🔵 Checkout session API called');
    const session = await getServerSession(authOptions);
    console.log('🔵 Session check:', { hasSession: !!session, user: session?.user?.email });
    
    const { priceId, planName, customerEmail } = await request.json();
    console.log('🔵 Request data:', { priceId, planName, customerEmail });

    if (!priceId) {
      console.log('🔴 No priceId provided');
      return NextResponse.json(
        { error: 'Price ID is required' },
        { status: 400 }
      );
    }

    // Use session email if available, otherwise use provided email or collect in Stripe
    const emailForCheckout = session?.user?.email || customerEmail || undefined;

    // Create Checkout Session
    console.log('🔵 Creating Stripe checkout session (no auth required)...');
    const checkoutSession = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: planName,
              description: `Dragonfly ${planName} Plan`,
            },
            unit_amount: priceId === 'price_pro_monthly' ? 4900 : 19900, // in cents
            recurring: {
              interval: 'month',
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${process.env.NEXTAUTH_URL}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXTAUTH_URL}/pricing?canceled=true`,
      customer_email: emailForCheckout,
      metadata: {
        userId: session?.user?.id || 'guest',
        planName: planName,
      },
    });

    console.log('✅ Stripe checkout session created:', checkoutSession.url);
    return NextResponse.json({ url: checkoutSession.url });
  } catch (error: any) {
    console.error('🔴 Stripe checkout error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
