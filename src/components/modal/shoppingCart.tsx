/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useGetProductsQuery } from '@/redux/services/api/products';
import { useGetVoucherByIdQuery, useUpdateVoucherQuantityMutation } from '@/redux/services/api/voucher';
import { Modal } from 'antd';
import Image from 'next/image';
import { useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { toast } from 'react-toastify';
import VoucherModal from './voucher';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  idUser: string;
};
const token =
  typeof window !== 'undefined'
    ? localStorage.getItem('token')
    : null;

const ShoppingCartModal: React.FC<Props> = ({ isOpen, onClose, idUser }) => {
  const { data: ListProducts } = useGetProductsQuery(undefined, {
    skip: !token,
  });

  const { data: ListVouchers } = useGetVoucherByIdQuery(idUser, {
    skip: !idUser || !token,
  });

  const [updateVoucherQuantity] = useUpdateVoucherQuantityMutation();
  const [isVoucherModalOpen, setIsVoucherModalOpen] = useState(false);
  const [selectedVoucher, setSelectedVoucher] = useState<any>(null);

  const total =
    ListProducts?.data?.reduce((sum, item) => {
      const price = item.sellPrice && item.sellPrice > 0 ? item.sellPrice : item.price;
      return sum + price;
    }, 0) || 0;

  const discountPercent = selectedVoucher?.discount || 0;
  const totalAfterDiscount = Math.round(total * (1 - discountPercent / 100));

  const handleOrder = async () => {
    if (selectedVoucher) {
      const updatedVoucher = {
        ...selectedVoucher,
        quantity: selectedVoucher.quantity - 1,
        usedQuantity: selectedVoucher.usedQuantity + 1,
      };
      try {
        await updateVoucherQuantity({ id: selectedVoucher._id, body: updatedVoucher }).unwrap();
        toast.success('Thanh toán thành công, đơn hàng đang được xác nhận!');
      } catch (error) {
        toast.error('Cập nhật số lượng voucher thất bại!');
      }    
    } else {
      toast.info('Đặt hàng không dùng mã giảm giá.');
    }
    onClose();
  };

  const handleClose = () => {
    setSelectedVoucher(null);
    onClose();
  };

  return (
    <Modal
      open={isOpen}
      onCancel={handleClose}
      footer={null}
      closable={false}
      width={800}
      height={400}
      styles={{ container: { padding: 0, height: '100%', backgroundColor: '#dddddd' }, body: { padding: 0, height: '100%' } }}>
      <div className="h-full w-full">
        <div className="h-10 px-4 flex items-center justify-between bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-t-lg">
          <span>Giỏ hàng</span>
          <IoClose
            onClick={handleClose}
            className="size-6 cursor-pointer"
          />
        </div>

        <div className="bg-white h-82 m-2 sm:m-4 flex flex-col justify-between">
          <div className="flex items-start flex-col md:flex-row gap-2 sm:gap-4 px-2 sm:px-4 pt-2 sm:pt-4 overflow-y-auto">
            <div className="w-full overflow-x-auto min-h-30">
              <table className="min-w-100 w-full h-full text-left border-separate border-spacing-y-2 bg-gray-100 text-xs sm:text-base">
                <thead>
                  <tr className="border-b">
                    <th></th>
                    <th className="py-2 w-28 sm:w-40">Sản phẩm</th>
                    <th className="py-2 text-center">Đơn giá</th>
                    <th className="py-2 text-center">SL</th>
                    <th className="py-2 text-center">Thành tiền</th>
                  </tr>
                </thead>
                <tbody>
                  {ListProducts?.data?.map((item, index) => {
                    const quantity = 1;
                    const price = item.sellPrice && item.sellPrice > 0 ? item.sellPrice : item.price;
                    const discount = item.sellPrice && item.sellPrice > 0 ? Math.round(100 - (item.sellPrice / item.price) * 100) : 0;
                    return (
                      <tr key={index} className="align-top">
                        <td>
                          <div className="w-5 h-13 md:h-17 flex items-center justify-center">
                            <button className="text-gray-400 hover:text-red-500">×</button>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-2 py-2">
                            <Image
                              width={40}
                              height={40}
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-10 sm:w-16 sm:h-16 object-cover rounded-md"
                            />
                            <div>
                              <div className="font-medium truncate max-w-20 sm:max-w-none">{item.name}</div>
                              <div className="text-xs text-gray-500 hidden sm:block">{item.description}</div>
                            </div>
                          </div>
                        </td>
                        <td>
                          <div className="flex flex-col gap-1 py-2 text-xs justify-center h-13 md:h-17">
                            <div className="font-semibold text-blue-700">{price.toLocaleString()}₫</div>
                            
                            <span className="line-through text-gray-400 font-semibold ml-1">
                                {totalAfterDiscount.toLocaleString()}₫
                              </span>
                          </div>
                        </td>
                        <td>
                          <div className="h-13 md:h-17 flex items-center justify-center">
                            <div className="flex items-center border rounded w-fit">
                              <button className="px-1 sm:px-2">-</button>
                              <span className="px-1 sm:px-2">{quantity}</span>
                              <button className="px-1 sm:px-2">+</button>
                            </div>
                          </div>
                        </td>
                        <td className="font-semibold">
                          <div className="h-13 md:h-17 flex items-center justify-center">{(price * quantity).toLocaleString()}₫</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-100 p-4 w-full md:max-w-55">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600 text-nowrap">Tạm tính:</span>
                <span className="font-semibold">{total.toLocaleString()}₫</span>
              </div>
              <div className="flex items-center gap-2 justify-between mb-2">
                <span className="text-gray-600 text-nowrap">Mã giảm giá:</span>
                <span className="font-semibold text-green-600">{selectedVoucher ? `-${selectedVoucher.discount}%` : 'Chưa áp dụng'}</span>
              </div>
              <div className="flex items-center gap-2 justify-between mb-4">
                <span className="text-gray-800 font-semibold text-nowrap">Tổng tiền:</span>
                <span className="text-red-600 font-bold text-lg">{totalAfterDiscount.toLocaleString()}₫</span>
              </div>
              <button
                className="w-full py-2 rounded bg-linear-to-r from-orange-400 to-red-500 text-white font-bold hover:opacity-50"
                onClick={handleOrder}>
                THANH TOÁN
              </button>
            </div>
          </div>

          <div>
            <button
              onClick={() => {
                setIsVoucherModalOpen(true);
              }}
              className="my-2 mx-4 px-4 py-2 bg-blue-100 rounded hover:bg-blue-200">
              Mã giảm giá
            </button>
          </div>

          <div className="flex justify-between items-center border-t border-gray-200 p-4">
            <button className="flex items-center gap-1 text-blue-600">
              <span className="text-xl">←</span> <span className="hover:underline">Tiếp tục mua hàng</span>
            </button>
            <button className="border border-blue-500 text-blue-500 px-4 py-1 rounded hover:bg-blue-50">Cập nhật</button>
          </div>
        </div>
      </div>
      <VoucherModal
        isOpen={isVoucherModalOpen}
        onClose={() => {
          setIsVoucherModalOpen(false);
        }}
        ListVouchers={ListVouchers}
        selectedVoucher={selectedVoucher}
        onSelectVoucher={(voucher) => {
          setSelectedVoucher(voucher);
          setIsVoucherModalOpen(false);
        }}
      />
    </Modal>
  );
};
export default ShoppingCartModal;
