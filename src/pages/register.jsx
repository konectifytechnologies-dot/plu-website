import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Spinner } from '@/components/ui/spinner';
import { csrf } from '@/lib/auth';
import axios from '@/lib/axios';
import { useNavigate } from 'react-router';
import ErrorAlert from '@/components/ui/error_alert';
import { getLoggedInUser } from '@/lib/auth';
import RegisterForm from '@/Features/Authentication/Components/Form/RegisterForm';

export default function Register() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      setLoading(true)
      await csrf();
      await axios.post('/api/v2/auth/session/login', formData)
      const user = await getLoggedInUser();
      console.log(user);
      if(user.id){
        navigate(`/account?account=${user.account}`)
      }
    }catch (error) {
            if (error.response?.status === 422) {
                setLoading(false)
               setError('Incorrect Password or Email, Please check and try again') 
            }
            setLoading(false)
            console.log(error.message)
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f6f3] flex items-center justify-center p-4 text-[#2d3748]">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8 md:p-10">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            {/* Spark Logo Icon */}
             <img src="/logo.png" width={200} height={200} alt="Disqav Logo" />
            
          </div>
          <h6 className="text-xl text-gray-500 font-sans">Create Account</h6>
          <p className="text-sm text-gray-500 font-figtree">
           Create Your Free Account
          </p>
        </div>
        {error && <ErrorAlert error={error} />}
        <div>
            <RegisterForm />
        </div>
        <div className="mt-8 text-center text-xs text-gray-500">
          Arleady Have An Account?{' '}
          <Link to="/" className="font-semibold text-primary font-figtree hover:underline">
            Login
          </Link>
        </div>

      </div>
    </div>
  );
}