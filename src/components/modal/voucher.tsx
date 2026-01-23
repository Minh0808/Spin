/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
import images from '@/configs/images';
import { Modal } from 'antd';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  ListVouchers?: any;
  selectedVoucher?: any;
  onSelectVoucher?: (voucherId: string | null) => void;
};

const VoucherModal: React.FC<Props> = ({ isOpen, onClose, ListVouchers, selectedVoucher, onSelectVoucher }) => {
  const [tempSelected, setTempSelected] = useState<any>(null);

  useEffect(() => {
    setTempSelected(selectedVoucher ?? null);
  }, [selectedVoucher, isOpen]);

  const HandleConfirm = () => {
    if (tempSelected) {
      toast.success(`Đã sử dụng mã giảm ${tempSelected.discount}%.`);
    }
    onSelectVoucher?.(tempSelected);
    onClose();
  };
  return (
    <Modal
      open={isOpen}
      onCancel={onClose}
      title="Mã giảm giá"
      width={550}
      height={500}
      footer={[
        <button key="cancel" onClick={onClose} className="px-4 py-1 rounded border mr-2 hover:opacity-50">Hủy</button>,
        <button
          key="ok"
          onClick={HandleConfirm}
          className="px-4 py-1 rounded bg-blue-500 text-white hover:opacity-50"
        >OK</button>,
      ]}
    >
      {ListVouchers?.data?.length === 0 ? (
        <p>Không có mã giảm giá</p>
      ) : (
        <div className="max-h-100 overflow-y-auto flex flex-row gap-2 md:flex-col">
          {ListVouchers?.data
            ?.filter((voucher: any) => voucher.quantity > 0)
            .map((voucher: any) => {
            const percentUsed = voucher.quantity > 0 ? Math.round((voucher.usedQuantity / voucher.quantity) * 100) : 0;
            const isSelected = tempSelected?._id === voucher._id;

            return (
              <div
                key={voucher._id}
                onClick={() => setTempSelected(voucher)}
                className={`mb-2 p-2 border rounded cursor-pointer w-fit md:w-full
                  ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                <div className="flex items-center flex-col md:flex-row gap-2">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    readOnly
                    className="mr-2"
                    tabIndex={-1}
                  />
                  <Image src={images.voucher} alt="Voucher" width={50} height={50} className="object-cover" />
                  <div className="flex flex-col">
                    <span className="font-bold text-nowrap">Mã: {voucher.code}</span>
                    <span>Giảm giá: {voucher.discount}%</span>
                  </div>
                  <div className="w-full mt-1">
                    <span>Số lượng: {voucher.quantity}</span>
                    <div className="w-full h-2 bg-gray-200 rounded">
                      <div className="h-2 bg-orange-400 rounded" style={{ width: `${percentUsed}%` }} />
                    </div>
                    <div className="text-gray-500 text-sm mt-1 flex flex-col">
                      <span>Đã dùng {percentUsed}%</span>
                      <span>HSD: {new Date(voucher.expirationDate).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                  <button
                    className="h-8 px-3 hover:opacity-80 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded whitespace-nowrap"
                    onClick={(e) => {
                      e.stopPropagation();
                      setTempSelected(voucher);
                    }}
                  >Sử dụng</button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Modal>
  );
};

export default VoucherModal;
