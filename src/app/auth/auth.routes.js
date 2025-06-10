"use strict";
var router_1 = require('@angular/router');
var login_component_1 = require("./login/login.component");
var forgot_password_component_1 = require("./forgot-password/forgot-password.component");
var create_account_component_1 = require("./create-account/create-account.component");
var reset_password_component_1 = require("./reset-password/reset-password.component");
var authRoutes = [
    { path: 'login', component: login_component_1.LoginComponent },
    { path: 'forgot-password', component: forgot_password_component_1.ForgotPasswordComponent },
    { path: 'create-account', component: create_account_component_1.CreateAccountComponent },
    { path: 'reset-password', component: reset_password_component_1.ResetPasswordComponent },
];
exports.authRouting = router_1.RouterModule.forChild(authRoutes);
//# sourceMappingURL=auth.routes.js.map