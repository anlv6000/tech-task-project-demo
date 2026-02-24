import { Link } from 'react-router';
import { CheckCircle, Zap, Shield, Users } from 'lucide-react';
import { Button } from '../../components/ui/button';

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">T</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">TPMS</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-600 hover:text-gray-900">Home</a>
              <a href="#about" className="text-gray-600 hover:text-gray-900">About</a>
              <a href="#contact" className="text-gray-600 hover:text-gray-900">Contact</a>
            </nav>
            <div className="flex gap-3">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link to="/register">
                <Button>Register</Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Quản lý dự án & nhiệm vụ
            <span className="text-indigo-600"> hiệu quả</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            TPMS giúp đội ngũ của bạn theo dõi tiến độ, phối hợp công việc và hoàn thành mục tiêu một cách dễ dàng
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/register">
              <Button size="lg" className="text-lg px-8">
                Get Started
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="text-lg px-8">
              Learn More
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <Zap className="text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Nhanh chóng</h3>
            <p className="text-gray-600">Tạo và quản lý dự án trong vài giây</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Hiệu quả</h3>
            <p className="text-gray-600">Theo dõi tiến độ realtime</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Cộng tác</h3>
            <p className="text-gray-600">Làm việc nhóm dễ dàng</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="text-red-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Bảo mật</h3>
            <p className="text-gray-600">Dữ liệu được mã hóa an toàn</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-20">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <span className="text-xl font-bold">TPMS</span>
              </div>
              <p className="text-gray-400">
                Giải pháp quản lý dự án toàn diện cho doanh nghiệp
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liên hệ</h4>
              <p className="text-gray-400">Email: info@tpms.com</p>
              <p className="text-gray-400">Phone: +84 123 456 789</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Theo dõi</h4>
              <p className="text-gray-400">Facebook | Twitter | LinkedIn</p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 TPMS. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
