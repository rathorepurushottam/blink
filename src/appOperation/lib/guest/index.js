import { AppOperation } from "../..";
import { GUEST_TYPE } from "../../types";

export default (appOperation) => ({
  register: (data) =>
    appOperation.post("auth/register-via-email", data, GUEST_TYPE),
  login: (data) =>
    appOperation.post("auth/login-via-password", data, GUEST_TYPE),
  forgot: (data) => appOperation.post("auth/reset-password", data, GUEST_TYPE),
  send_otp: (data) => appOperation.post("auth/send-otp", data, GUEST_TYPE),
  register_otp: (data) =>
    appOperation.post("auth/register-user", data, GUEST_TYPE),
  login_mobile: (data) =>
    appOperation.post("auth/login-via-mobile", data, GUEST_TYPE),
    verify_otp: (data) =>
      appOperation.post('auth/verify-otp', data, GUEST_TYPE),
    socail_login: (data) =>
      appOperation.post("auth/social-login", data, GUEST_TYPE),
});
