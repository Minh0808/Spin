import { useLogoutMutation } from "@/redux/services/api/auth";
import { toast } from "react-toastify";

const Nav = () => {
  const [logout] = useLogoutMutation();
  const handleLogout = async () => {
    try {
      await logout().unwrap();
      toast.success("Đăng xuất thành công");
    } catch (error) {
      console.log(error);
    }
  }
  return <nav>
    <div>
        <button 
          className="z-10 bg-blue-400 cursor-pointer" onClick={handleLogout}
        >
          Đăng xuất
        </button>
      </div>
  </nav>;
};

export default Nav;