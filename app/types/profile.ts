export type address = {
  address: string;
  city: string;
  state: string;
  country: string;
  pincode: string;
  image: string;
  email: string;
};
export type bank = {
  acc_number: string;
  name: string;
  ifsc: string;
};
export type props = {
  address: address;
  bank: bank;
};