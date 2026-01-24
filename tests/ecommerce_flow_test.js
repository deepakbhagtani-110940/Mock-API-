/**
 * Example Test: E-commerce Checkout Flow with Mocked APIs
 * 
 * This test demonstrates a complete user journey with multiple
 * API mocks for an e-commerce checkout process
 */

module.exports = {
  '@tags': ['mock', 'e2e', 'checkout'],

  before: function(browser) {
    console.log('\n🛒 Starting E-commerce Checkout Test');
    
    // Verify extension is ready
    browser.pingExtension();
  },

  after: function(browser) {
    browser.clearAllMocks().end();
  },

  'Complete checkout flow with mocked APIs': function(browser) {
    // Mock product catalog
    browser.mockNetworkRequest({
      id: 100,
      urlPattern: '**/api/products*',
      responseBody: [
        { id: 1, name: 'Product A', price: 29.99, stock: 10 },
        { id: 2, name: 'Product B', price: 49.99, stock: 5 }
      ]
    });

    // Mock cart operations
    browser.mockNetworkRequest({
      id: 101,
      urlPattern: '**/api/cart',
      method: 'POST',
      responseBody: {
        success: true,
        cartId: 'test-cart-123',
        items: [
          { productId: 1, quantity: 2, total: 59.98 }
        ],
        total: 59.98
      }
    });

    // Mock payment processing
    browser.mockNetworkRequest({
      id: 102,
      urlPattern: '**/api/payment*',
      responseBody: {
        success: true,
        transactionId: 'txn-mock-456',
        status: 'approved',
        message: 'Payment processed successfully'
      }
    });

    // Mock order confirmation
    browser.mockNetworkRequest({
      id: 103,
      urlPattern: '**/api/orders*',
      method: 'POST',
      responseBody: {
        orderId: 'ORD-789',
        status: 'confirmed',
        estimatedDelivery: '2024-02-01',
        trackingNumber: 'TRACK-123456'
      }
    });

    // Execute test flow
    browser
      .url('https://example-shop.com')
      .pause(2000)
      
      // Browse products
      .assert.containsText('body', 'Product A')
      .click('#add-to-cart-1')
      .pause(1000)
      
      // Verify cart
      .assert.containsText('.cart-total', '59.98')
      
      // Proceed to checkout
      .click('#checkout-button')
      .pause(2000)
      
      // Fill payment details
      .setValue('#card-number', '4111111111111111')
      .setValue('#cvv', '123')
      .click('#submit-payment')
      .pause(2000)
      
      // Verify success
      .assert.containsText('body', 'Payment processed successfully')
      .assert.containsText('body', 'ORD-789')
      .assert.containsText('body', 'TRACK-123456');
  }
};
