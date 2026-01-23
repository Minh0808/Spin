import ShoppingCartModal from '@/components/modal/shoppingCart';
import { useLogoutMutation } from '@/redux/services/api/auth';
import { useState } from 'react';
import { GiShoppingCart } from 'react-icons/gi';
import { toast } from 'react-toastify';

type Props = {
  idUser: string;
};
const Nav = ({ idUser }: Props) => {
  const [logout] = useLogoutMutation();
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = async () => {
    try {
      await logout().unwrap();
      toast.success('Đăng xuất thành công');
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <nav className="flex items-center justify-end h-10 px-10">
      <div className="flex items-center gap-2">
        <GiShoppingCart
          onClick={() => setIsOpen(!isOpen)}
          className="text-blue-800 size-7 cursor-pointer hover:opacity-50"
        />
        <button
          className="z-10 bg-blue-700 text-white font-bold text-sm w-30 h-7 hover:opacity-50 cursor-pointer rounded"
          onClick={handleLogout}>
          Đăng xuất
        </button>
      </div>
      <ShoppingCartModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        idUser={idUser}
      />
    </nav>
  );
};

export default Nav;
