export interface Voucher {
  id?: string;
  code?: string;
  idUser?: string;
  discount?: number;
  expirationDate?: Date;
  isActive?: boolean;
  quantity?: number;
  usedQuantity?: number;
}

export interface CreateVoucherRequest {
  code?: string;
  idUser?: string;
  discount?: number;
  expirationDate?: Date;
  isActive?: boolean;
  quantity?: number;
  usedQuantity?: number;
}