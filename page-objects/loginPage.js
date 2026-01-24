/**
 * Example Page Object Model
 * Demonstrates best practices for page object pattern
 */

const loginCommands = {
  /**
   * Navigate to login page
   */
  navigate: function() {
    return this.navigate(this.api.launchUrl + '/login');
  },

  /**
   * Perform login
   */
  login: function(username, password) {
    return this
      .waitForElementVisible('@usernameInput')
      .setValue('@usernameInput', username)
      .setValue('@passwordInput', password)
      .click('@submitButton')
      .waitForElementVisible('@successMessage');
  },

  /**
   * Mock login API
   */
  mockLoginApi: function(responseData = {}) {
    const defaultResponse = {
      success: true,
      user: {
        id: 123,
        username: 'testuser',
        email: 'test@example.com',
        token: 'mock-jwt-token'
      }
    };

    this.api.mockNetworkRequest({
      id: 1000,
      urlPattern: '**/api/auth/login',
      method: 'POST',
      responseBody: { ...defaultResponse, ...responseData },
      statusCode: 200
    });

    return this;
  }
};

module.exports = {
  commands: [loginCommands],
  
  elements: {
    usernameInput: {
      selector: '#username'
    },
    passwordInput: {
      selector: '#password'
    },
    submitButton: {
      selector: 'button[type="submit"]'
    },
    successMessage: {
      selector: '.success-message'
    },
    errorMessage: {
      selector: '.error-message'
    }
  }
};
