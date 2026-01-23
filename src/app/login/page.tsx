'use client';
/* eslint-disable @typescript-eslint/no-explicit-any */
import images from '@/configs/images';
import { useLoginMutation } from '@/redux/services/api/auth';
import { Checkbox, message } from 'antd';
import router from 'next/router';
import { useEffect, useState } from 'react';
import { IoIosEye, IoIosEyeOff } from 'react-icons/io';

const AuthLogin = () => {
  const [login] = useLoginMutation();
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const onSignin = async () => {
    try {
      if (!username) return message.warning('Vui lòng nhập tên đăng nhập');
      if (!password) return message.warning('Vui lòng nhập mật khẩu');
      const payload = {
        phone: username?.trim(),
        password: password?.trim(),
      };
      await login(payload).unwrap();
      message.success('Đăng nhập thành công');
    } catch (error: any) {
      message.error(error?.message || 'Đăng nhập thất bại');
    }
  };

  const token =
    typeof window !== 'undefined'
      ? document.cookie
          .split('; ')
          .find((row) => row.startsWith('token='))
          ?.split('=')[1]
      : undefined;

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      router.push('/');
    }
  }, [token]);
  return (
    <div
      style={{
        backgroundImage: `url(${images.background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      className="h-screen flex items-center justify-center">
      <div className="flex flex-col gap-6 max-w-132 w-full max-h-fit sm:max-h-163.75 h-full m-auto px-6 sm:px-12 py-6 sm:py-8 border border-[#FFFFFF] rounded-xl rounded-6 bg-linear-to-b from-white/80 to-[#AAD6FF]/80">
        <div className="flex flex-col gap-12">
          <div
            id="loginTitle"
            className="flex flex-col items-center gap-2">
            <span className="text-3xl font-bold text-center text-[#2350DB] font-sans">ĐĂNG NHẬP TÀI KHOẢN</span>
            <h5 className="font-bold text-lg">
              Admin <span className="font-normal text-gray-600">chào mừng bạn quay trở lại</span>
            </h5>
          </div>

          <div className="flex flex-col gap-4">
            <div className="w-full bg-white border-[#7BBDFF] border rounded-2 p-2 flex flex-row items-center rounded-lg">
              <input
                onChange={(e) => setUsername(e.target.value || '')}
                placeholder="Tên đăng nhập"
                type="text"
                value={username || ''}
                className="bg-white w-full placeholder:text-[#666666] text-base font-normal focus-visible:outline-none px-2"
              />
            </div>
            <div className="flex w-full bg-white border-[#7BBDFF] focus:border-[#0579ec] border rounded-2 p-2 flex-row items-center rounded-lg">
              <input
                onKeyDown={(e) => {
                  if (e.key === 'Enter') onSignin();
                }}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
                value={password || ''}
                type={showPassword ? 'text' : 'password'}
                className="bg-white w-full placeholder:text-[#666666] text-base font-normal focus-visible:outline-none focus:border-[#7BBDFF] px-2"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="size-6 cursor-pointer">
                {showPassword ? <IoIosEye className="w-full h-full" /> : <IoIosEyeOff className="w-full h-full" />}
              </button>
            </div>
            <div className="flex flex-row items-center justify-start pl-1">
              <Checkbox />
              <label className="font-normal text-base font-sans text-[#666666] pl-2">Nhớ mật khẩu</label>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <button
              onClick={onSignin}
              className="bg-[#2350DB] cursor-pointer text-white h-10 rounded-lg hover:bg-white hover:text-gray-900 font-bold text-lg">
              Đăng nhập
            </button>
            <button className="text-[#2350DB] cursor-pointer underline font-bold hover:opacity-50">Quên mật khẩu</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLogin;
