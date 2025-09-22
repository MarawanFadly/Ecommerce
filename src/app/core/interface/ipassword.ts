export interface IPassword extends IForgetPassword{
  NewPassword: string ;
}
export interface IForgetPassword {
  email: string ;
}
export interface IResetPassword {
  resetCode: string;
}