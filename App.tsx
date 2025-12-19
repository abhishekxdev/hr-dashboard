
import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  MessageSquare, 
  MoreHorizontal, 
  ArrowUpRight, 
  LayoutDashboard,
  Plus,
  Share2,
  ChevronRight,
  ArrowUpRight as ArrowIcon,
  Mail,
  Phone,
  MapPin,
  ClipboardList,
  Users,
  FileText,
  Link2,
  TrendingUp,
  Layout,
  Calendar,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock,
  Home,
  Briefcase,
  DollarSign,
  PieChart as PieChartIcon,
  BarChart3,
  UserCheck,
  UserX
} from 'lucide-react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Area,
  AreaChart,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';

// --- Types & Interfaces ---

interface Task {
  id: number;
  title: string;
  endIn: string;
}

interface Employee {
  id: string;
  name: string;
  date: string;
  scheduleIn: string;
  scheduleOut: string;
  status: 'On-Time' | 'Late';
}

interface PayrollRecord {
  id: string;
  name: string;
  level: string;
  amount: string;
  overtime: string;
  status: 'Pending' | 'Paid';
}

// --- Mock Data ---

const PERFORMANCE_DATA = [
  { subject: 'Diversity', A: 120, fullMark: 150 },
  { subject: 'Investment', A: 98, fullMark: 150 },
  { subject: 'Campaign', A: 86, fullMark: 150 },
  { subject: 'Sustainability', A: 99, fullMark: 150 },
  { subject: 'Workload', A: 85, fullMark: 150 },
  { subject: 'Salary', A: 65, fullMark: 150 },
  { subject: 'Satisfaction', A: 110, fullMark: 150 },
  { subject: 'Ovr. Performance', A: 130, fullMark: 150 },
];

const CASHFLOW_DATA = [
  { name: 'Jan', value: 40 },
  { name: 'Feb', value: 35 },
  { name: 'Mar', value: 45 },
  { name: 'Apr', value: 30 },
  { name: 'May', value: 60 },
  { name: 'Jun', value: 45 },
  { name: 'Jul', value: 50 },
];

const PAYROLL_RECORDS: PayrollRecord[] = [
  { id: 'EM-0928', name: 'Arthur Sjorgen', level: 'Employee', amount: '$12,892.92', overtime: '$67.92', status: 'Pending' },
  { id: 'EM-1342', name: 'Robert Fox', level: 'Employee', amount: '$12,892.92', overtime: '$76.54', status: 'Paid' },
  { id: 'EM-3821', name: 'Esther Howard', level: 'Employee', amount: '$12,892.92', overtime: '$99.42', status: 'Paid' },
  { id: 'EM-1829', name: 'Savannah Nguyen', level: 'Staff', amount: '$12,892.92', overtime: '$54.97', status: 'Paid' },
  { id: 'EM-2372', name: 'Albert Flores', level: 'Staff', amount: '$12,892.92', overtime: '$78.65', status: 'Pending' },
  { id: 'EM-3812', name: 'Ronald Richards', level: 'Staff', amount: '$12,892.92', overtime: '$89.81', status: 'Paid' },
  { id: 'EM-2273', name: 'Jane Cooper', level: 'Employee', amount: '$12,892.92', overtime: '$95.79', status: 'Pending' },
  { id: 'EM-1126', name: 'Courtney Henry', level: 'Employee', amount: '$12,892.92', overtime: '$66.95', status: 'Pending' },
  { id: 'EM-2312', name: 'Brooklyn Simmons', level: 'Employee', amount: '$12,892.92', overtime: '$182.93', status: 'Pending' },
  { id: 'EM-2364', name: 'Annette Black', level: 'Employee', amount: '$12,892.92', overtime: '$158.77', status: 'Pending' },
  { id: 'EM-4643', name: 'Dianne Russell', level: 'Employee', amount: '$12,892.92', overtime: '$288.93', status: 'Paid' },
  { id: 'EM-4492', name: 'Cameron Williamson', level: 'Employee', amount: '$12,892.92', overtime: '$78.82', status: 'Pending' },
  { id: 'EM-4521', name: 'Jerome Bell', level: 'Employee', amount: '$12,892.92', overtime: '$98.23', status: 'Paid' },
];

const TASKS: Task[] = [
  { id: 1, title: 'Creating new broadcast message for new Employee', endIn: '2 Days' },
  { id: 2, title: 'Creating campain task for Digital Marketing', endIn: '6 Days' },
  { id: 3, title: 'Creating conference meet with stakeholders', endIn: '9 Days' },
  { id: 4, title: 'Move all finance files to new directory', endIn: '24 Days' },
];

const EMPLOYEES: Employee[] = [
  { id: 'EM-4492', name: 'Bessie Cooper', date: '12 June 2024', scheduleIn: '09.30', scheduleOut: '17.00', status: 'On-Time' },
  { id: 'EM-4492', name: 'Arthur Sjorgen', date: '12 June 2024', scheduleIn: '08.55', scheduleOut: '17.00', status: 'On-Time' },
  { id: 'EM-4492', name: 'Jenny Wilson', date: '12 June 2024', scheduleIn: '08.40', scheduleOut: '17.00', status: 'On-Time' },
  { id: 'EM-4492', name: 'Kathryn Murphy', date: '12 June 2024', scheduleIn: '09.20', scheduleOut: '17.00', status: 'Late' },
  { id: 'EM-4492', name: 'Marvin McKinney', date: '12 June 2024', scheduleIn: '09.00', scheduleOut: '17.00', status: 'On-Time' },
  { id: 'EM-4492', name: 'Kristin Watson', date: '12 June 2024', scheduleIn: '10.00', scheduleOut: '17.00', status: 'Late' },
];

// --- New Mock Data for Missing Features ---

// Employee Overview Data
const EMPLOYMENT_TYPE_DATA = [
  { name: 'Full-Time', value: 2850, color: '#3b82f6' },
  { name: 'Part-Time', value: 680, color: '#10b981' },
  { name: 'Contract', value: 452, color: '#f59e0b' },
];

const DEPARTMENT_DATA = [
  { name: 'Engineering', count: 1240 },
  { name: 'Sales', count: 890 },
  { name: 'Marketing', count: 650 },
  { name: 'HR', count: 420 },
  { name: 'Finance', count: 380 },
  { name: 'Operations', count: 402 },
];

const GENDER_DATA = [
  { name: 'Male', value: 2150, color: '#3b82f6' },
  { name: 'Female', value: 1832, color: '#ec4899' },
];

// Hiring & Recruitment Data
const RECRUITMENT_FUNNEL_DATA = [
  { stage: 'Applied', count: 450 },
  { stage: 'Screened', count: 320 },
  { stage: 'Interview', count: 180 },
  { stage: 'Offer', count: 45 },
  { stage: 'Joined', count: 28 },
];

const TIME_TO_HIRE_DATA = [
  { month: 'Jan', days: 18 },
  { month: 'Feb', days: 22 },
  { month: 'Mar', days: 16 },
  { month: 'Apr', days: 20 },
  { month: 'May', days: 15 },
  { month: 'Jun', days: 19 },
];

const OPEN_POSITIONS = [
  { id: 'POS-001', title: 'Senior Frontend Developer', department: 'Engineering', applicants: 45, status: 'Active' },
  { id: 'POS-002', title: 'Product Manager', department: 'Product', applicants: 32, status: 'Active' },
  { id: 'POS-003', title: 'Sales Executive', department: 'Sales', applicants: 28, status: 'Active' },
  { id: 'POS-004', title: 'UX Designer', department: 'Design', applicants: 52, status: 'Active' },
];

// Attendance & Leave Data
const LEAVE_TYPE_DATA = [
  { name: 'Sick Leave', count: 145, color: '#ef4444' },
  { name: 'Casual Leave', count: 320, color: '#3b82f6' },
  { name: 'Paid Leave', count: 890, color: '#10b981' },
  { name: 'Unpaid Leave', count: 45, color: '#f59e0b' },
];

// Payroll Breakdown Data
const SALARY_SPLIT_DATA = [
  { name: 'Basic', amount: 2450000, color: '#3b82f6' },
  { name: 'HRA', amount: 980000, color: '#10b981' },
  { name: 'Bonus', amount: 490000, color: '#f59e0b' },
  { name: 'Variable', amount: 392000, color: '#ec4899' },
];

const DEDUCTIONS_DATA = [
  { name: 'PF', amount: 294000, color: '#3b82f6' },
  { name: 'ESI', amount: 98000, color: '#10b981' },
  { name: 'Tax', amount: 392000, color: '#ef4444' },
];

const PAYROLL_TREND_DATA = [
  { month: 'Jan', amount: 3800000 },
  { month: 'Feb', amount: 3850000 },
  { month: 'Mar', amount: 3900000 },
  { month: 'Apr', amount: 3950000 },
  { month: 'May', amount: 4000000 },
  { month: 'Jun', amount: 4312000 },
];

// Compliance Data
const COMPLIANCE_STATUS = [
  { item: 'PF Filing', status: 'Completed', dueDate: '15 Jun 2024', daysRemaining: 0 },
  { item: 'ESIC Filing', status: 'Pending', dueDate: '20 Jun 2024', daysRemaining: 8 },
  { item: 'TDS Filing', status: 'Completed', dueDate: '10 Jun 2024', daysRemaining: 0 },
  { item: 'Contract Renewals', status: 'Alert', dueDate: '25 Jun 2024', daysRemaining: 13 },
];

// --- Shared Components ---

const Header: React.FC<{ activeTab: string; onTabChange: (tab: string) => void }> = ({ activeTab, onTabChange }) => (
  <header className="flex items-center justify-between py-6 px-10 bg-white shadow-sm sticky top-0 z-50">
    <div className="flex items-center space-x-8">
      <div className="bg-black p-2.5 rounded-xl flex items-center justify-center">
        <LayoutDashboard className="text-white w-6 h-6" />
      </div>
      <nav className="flex items-center space-x-2 text-sm font-medium text-gray-400">
        {['Dashboard', 'Employee Overview', 'Hiring & Recruitment', 'Attendance & Leave', 'Payroll Overview', 'Compliance', 'Application Offer', 'Employee Payroll'].map((tab) => (
          <button 
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`px-4 py-2 rounded-lg transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-md' : 'hover:text-black hover:bg-gray-100'}`}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
    
    <div className="flex items-center space-x-4">
      <div className="relative group">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-gray-400" />
        </div>
        <input 
          type="text" 
          placeholder="Search Anything" 
          className="bg-gray-100 pl-10 pr-16 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
        />
        <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-xs text-gray-400">
          ⌘ + F
        </div>
      </div>
      <button className="p-2 text-gray-400 hover:text-gray-600">
        <Bell className="w-5 h-5" />
      </button>
      <button className="p-2 text-gray-400 hover:text-gray-600 relative">
        <MessageSquare className="w-5 h-5" />
        <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="flex items-center space-x-2 border-l pl-4 border-gray-200">
        <img src="https://picsum.photos/seed/arthur/40/40" alt="Profile" className="w-10 h-10 rounded-full" />
      </div>
    </div>
  </header>
);

// --- Employee Payroll Components ---

const InventoryOrderCard: React.FC<{ 
  id: string; 
  title: string; 
  dept: string; 
  price: string; 
  status: 'Delivered' | 'Waiting Approval';
  date: string;
  orderedBy: string;
  payment: string;
  image: string;
}> = ({ id, title, dept, price, status, date, orderedBy, payment, image }) => (
  <div className="p-6 bg-white rounded-[32px] border border-gray-50 mb-4 hover:shadow-lg transition-all w-full">
    <div className="flex justify-between items-start mb-6">
      <div className="flex items-center space-x-4">
        <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center">
          <img src={image} alt="" className="w-10 h-10 object-contain" />
        </div>
        <div>
          <p className="text-xs text-gray-400 font-medium mb-1">Order ID <span className="text-gray-800 font-bold">{id}</span></p>
          <h4 className="font-bold text-gray-900">{title}</h4>
          <p className="text-[10px] text-gray-400">{dept}</p>
        </div>
      </div>
      <div className="text-right">
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold mb-2 ${
          status === 'Delivered' ? 'bg-emerald-50 text-emerald-500' : 'bg-orange-50 text-orange-400'
        }`}>
          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${status === 'Delivered' ? 'bg-emerald-500' : 'bg-orange-400'}`}></span>
          {status}
        </span>
        <p className="text-xl font-bold text-gray-900">{price}</p>
      </div>
    </div>
    
    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-50">
      <div>
        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Order Date</p>
        <p className="text-xs font-semibold text-gray-800">{date}</p>
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Ordered By</p>
        <p className="text-xs font-semibold text-gray-800">{orderedBy}</p>
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Payment Type</p>
        <p className="text-xs font-semibold text-gray-800">{payment}</p>
      </div>
    </div>
  </div>
);

const EmployeePayroll: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      {/* Page Header */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Hello, Arthur Sjorgen</h1>
          <p className="text-gray-400 text-lg">It's Tuesday, 4 June 2024</p>
        </div>
        <div className="flex space-x-4">
          <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-sm font-semibold shadow-sm border border-gray-100 flex items-center hover:bg-gray-50 transition-colors">
            Add Reimbursement
          </button>
          <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-sm font-semibold shadow-sm border border-gray-100 flex items-center hover:bg-gray-50 transition-colors">
            New Payroll
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Cashflow & Inventory */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          
          {/* Cashflow Report */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold">Cashflow Report</h3>
                <p className="text-xs text-gray-400">Monthly cash flow of your company</p>
              </div>
              <div className="flex space-x-2 bg-gray-50 p-1 rounded-xl">
                <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold shadow-md">This Month</button>
                <button className="px-4 py-1.5 text-gray-400 text-[10px] font-bold">Last Month</button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Layout className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold">$53,427</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Inventory Valuation</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold">$53,427</h4>
                  <p className="text-[10px] text-gray-400 font-medium">Payroll Expenses</p>
                </div>
              </div>
            </div>

            <div className="h-48 w-full -mx-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={CASHFLOW_DATA}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }}
                  />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    fillOpacity={1} 
                    fill="url(#colorValue)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Inventory Orders */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h3 className="text-xl font-bold">Inventory Orders</h3>
                <p className="text-xs text-gray-400">Monthly procurement of goods</p>
              </div>
              <div className="flex space-x-2 bg-gray-50 p-1 rounded-xl">
                <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold shadow-md">This Month</button>
                <button className="px-4 py-1.5 text-gray-400 text-[10px] font-bold">Last Month</button>
              </div>
            </div>

            <InventoryOrderCard 
              id="Inv-31982"
              title="Logitech MX Master 2"
              dept="Inv. Design & Research Division"
              price="$40.89"
              status="Delivered"
              date="24 September 2023"
              orderedBy="Cameron Williamson"
              payment="Reimbursement"
              image="https://cdn-icons-png.flaticon.com/512/2884/2884149.png"
            />

            <InventoryOrderCard 
              id="Inv-8269"
              title="DBE DJ200"
              dept="Inv. Design & Research Division"
              price="$128.7"
              status="Waiting Approval"
              date="24 September 2023"
              orderedBy="Cameron Williamson"
              payment="Reimbursement"
              image="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            />
          </div>

        </div>

        {/* Right Column: Employee Monthly Payroll */}
        <div className="col-span-12 lg:col-span-8">
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Employee Monthly Payroll</h3>
                <p className="text-sm text-gray-400">Employee monthly payroll data</p>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <input 
                  type="text" 
                  placeholder="Search Employee" 
                  className="bg-gray-50 pl-12 pr-6 py-3 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 border border-transparent"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 text-xs uppercase tracking-wider">
                    <th className="pb-6 font-bold">Employee ID</th>
                    <th className="pb-6 font-bold">Full Name</th>
                    <th className="pb-6 font-bold">Job Levels</th>
                    <th className="pb-6 font-bold">Monthly Payroll</th>
                    <th className="pb-6 font-bold">Overtime Paid</th>
                    <th className="pb-6 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {PAYROLL_RECORDS.map((rec, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                      <td className="py-4 text-sm font-medium text-gray-600">{rec.id}</td>
                      <td className="py-4 text-sm font-bold text-gray-900">{rec.name}</td>
                      <td className="py-4 text-sm text-gray-500 font-medium">{rec.level}</td>
                      <td className="py-4 text-sm font-bold text-blue-600">{rec.amount}</td>
                      <td className="py-4 text-sm font-bold text-gray-700">{rec.overtime}</td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold ${
                          rec.status === 'Paid' ? 'bg-blue-50 text-blue-500' : 'bg-red-50 text-red-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-2 ${rec.status === 'Paid' ? 'bg-blue-500' : 'bg-red-400'}`}></span>
                          {rec.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Application Offer Components ---

const ApplicantCard: React.FC<{ name: string; role: string; exp: string; active?: boolean }> = ({ name, role, exp, active }) => (
  <div className={`p-6 rounded-[32px] mb-6 w-full ${active ? 'bg-white shadow-xl shadow-blue-500/5' : 'bg-white/50'}`}>
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center space-x-4">
        <img src={`https://i.pravatar.cc/150?u=${name}`} alt="" className="w-12 h-12 rounded-xl object-cover" />
        <div>
          <h4 className="font-bold text-gray-900">{name}</h4>
          <p className="text-xs text-gray-400 font-medium">{role} • {exp}</p>
        </div>
      </div>
      <button className={`p-2 rounded-xl ${active ? 'bg-blue-600 text-white' : 'bg-blue-50 text-blue-600'}`}>
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>

    <div className="grid grid-cols-3 gap-4 mb-6">
      <div>
        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Hard Skills</p>
        <p className="text-lg font-bold text-gray-800">1029</p>
      </div>
      <div>
        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Soft Skills</p>
        <p className="text-lg font-bold text-gray-800">1352</p>
      </div>
      <div>
        <p className="text-[10px] text-gray-400 uppercase font-bold tracking-tight mb-1">Ovr. Score</p>
        <p className="text-lg font-bold text-gray-800">1174</p>
      </div>
    </div>

    <div className="pt-4 border-t border-gray-50">
      <p className="text-sm font-bold text-gray-900 mb-4">Past Experience</p>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
            <div className="w-4 h-4 bg-blue-600 rounded-sm"></div>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">Drupal, Inc.</p>
            <p className="text-[10px] text-gray-400">2022 - 2024 • 2 Years 3 Month</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
            <div className="w-4 h-4 bg-emerald-500 rounded-sm"></div>
          </div>
          <div>
            <p className="text-xs font-bold text-gray-800">Slack, Inc.</p>
            <p className="text-[10px] text-gray-400">2020 - 2022 • 2 Years 8 Month</p>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const DetailField: React.FC<{ label: string; value: string; className?: string }> = ({ label, value, className }) => (
  <div className={`p-4 bg-gray-50 rounded-2xl ${className}`}>
    <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">{label}</p>
    <p className="text-sm font-semibold text-gray-800">{value}</p>
  </div>
);

const ApplicationOffer: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10 flex gap-8">
      {/* Left Sidebar: Applicant Profile */}
      <div className="w-[400px] flex-shrink-0">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Applicant Profile</h2>
            <p className="text-sm text-gray-400">Job applicant profiles on your vacancies</p>
          </div>
          <button className="p-3 bg-white rounded-2xl border border-gray-100 shadow-sm text-gray-400 hover:text-gray-900 transition-colors">
            <Search className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <ApplicantCard name="Jonathan Baker" role="UIUX Designer" exp="4th Years" active />
          <ApplicantCard name="Floyd Miles" role="UIUX Designer" exp="6th Years" />
          <ApplicantCard name="Jenny Wilson" role="UIUX Designer" exp="4th Years" />
        </div>
      </div>

      {/* Main Content: Details */}
      <div className="flex-1 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Applicant Information Details</h2>
            <p className="text-sm text-gray-400">Detailed information of job seekers</p>
          </div>
          <button className="p-3 bg-white rounded-2xl border border-gray-100 shadow-sm text-gray-400">
            <Share2 className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Header Card */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center space-x-6">
              <img src="https://i.pravatar.cc/150?u=JonathanBaker" alt="" className="w-16 h-16 rounded-2xl object-cover" />
              <div>
                <h3 className="text-2xl font-bold text-gray-900">Jonathan Baker</h3>
                <p className="text-sm text-gray-400 font-medium">Candidate #APL002</p>
              </div>
            </div>
            <div className="flex space-x-3">
              <button className="px-6 py-3 bg-gray-100 text-gray-500 rounded-2xl text-sm font-bold hover:bg-gray-200 transition-colors">Move To Scouting</button>
              <button className="px-6 py-3 bg-red-500 text-white rounded-2xl text-sm font-bold hover:bg-red-600 transition-colors">Delete Candidate</button>
              <button className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-sm font-bold hover:bg-blue-700 transition-colors">Accept Applicant</button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <DetailField label="Job Applied" value="Full Time UI Designer" />
            <DetailField label="Years of Experience" value="5 Years of Experience" />
            <DetailField label="Years of Experience" value="Visual Design, Motion Design" />
            <DetailField label="Applicant E-mail" value="jonbaker@gmail.com" />
            <DetailField label="Phone Number" value="(406) 555-0120" />
            <DetailField label="Address" value="74C Aaliyah River, Bayerhaven" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {/* Recruitment Progress */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Recruitment Progress</h3>
                <p className="text-xs text-gray-400">Recruitment process that has been done</p>
              </div>
              <button className="p-3 bg-gray-50 rounded-2xl">
                <ArrowIcon className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 bg-gray-50 rounded-[32px] space-y-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-gray-800">Completion of take home test</h4>
                <p className="text-xs text-gray-400">12 June 2024</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-[32px] space-y-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-gray-800">Interview meeting with HR Manager</h4>
                <p className="text-xs text-gray-400">12 June 2024</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-[32px] space-y-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Plus className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-gray-800">Completion of health forms</h4>
                <p className="text-xs text-gray-400">12 June 2024</p>
              </div>
              <div className="p-6 bg-gray-50 rounded-[32px] space-y-6">
                <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                  <Link2 className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-gray-800">Administrative file collection</h4>
                <p className="text-xs text-gray-400">12 June 2024</p>
              </div>
            </div>
          </div>

          {/* Past Experience Detail */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Past Experience</h3>
                <p className="text-xs text-gray-400">Work experience of job seekers</p>
              </div>
              <button className="p-3 bg-gray-50 rounded-2xl">
                <ArrowIcon className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            
            <div className="relative pl-6 space-y-8 before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[1px] before:bg-gray-100 before:border-l before:border-dashed before:border-gray-300">
              {/* Item 1 */}
              <div>
                <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-white"></div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white">
                    <div className="w-6 h-6 border-2 border-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Drupal, Inc.</h4>
                    <p className="text-xs text-gray-400">Full Time UI Designer • Jan 2022 - Feb 2024</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-[32px] space-y-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Short Resume</p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      In Drupal I worked on interfaces and did a lot of interviews with stakeholders and users which allowed us to get feedback and also insight into the project we were working on.
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Interviewer Scoring</p>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="p-3 bg-white rounded-xl text-center">
                        <p className="text-[10px] text-gray-400 font-bold mb-1">Hard Skills</p>
                        <p className="text-sm font-bold text-gray-900">1290</p>
                      </div>
                      <div className="p-3 bg-white rounded-xl text-center">
                        <p className="text-[10px] text-gray-400 font-bold mb-1">Soft Skills</p>
                        <p className="text-sm font-bold text-gray-900">1290</p>
                      </div>
                      <div className="p-3 bg-white rounded-xl text-center">
                        <p className="text-[10px] text-gray-400 font-bold mb-1">Ovr. Score</p>
                        <p className="text-sm font-bold text-gray-900">1290</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="pt-4">
                <div className="absolute left-[-5px] top-[460px] w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                    <div className="w-4 h-4 bg-white rounded-sm"></div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Slack, Inc.</h4>
                    <p className="text-xs text-gray-400">Full Time UI Designer • Jan 2020 - Feb 2022</p>
                  </div>
                </div>
                <div className="bg-gray-50 p-6 rounded-[32px] space-y-4">
                  <div>
                    <p className="text-[10px] uppercase font-bold text-gray-400 mb-2">Short Resume</p>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      In this company I learned a lot about UI design and the process of designing well and correctly. I also learned to collaborate with other divisions well and correctly to achieve common goals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Admin Docs Footer */}
        <div className="bg-white p-8 rounded-[40px] shadow-sm flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold text-gray-900">Administration Docs</h3>
            <p className="text-sm text-gray-400">Assets you have in your account</p>
          </div>
          <button className="p-4 bg-gray-50 rounded-2xl">
            <ArrowIcon className="w-6 h-6 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Employee Overview Component ---

const EmployeeOverview: React.FC = () => {
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#ef4444'];
  
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Employee Overview</h1>
          <p className="text-gray-400 text-lg">Complete snapshot of your workforce</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">3,982</h3>
          <p className="text-sm text-gray-400 font-medium">Total Employees</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">3,745</h3>
          <p className="text-sm text-gray-400 font-medium">Active Employees</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">237</h3>
          <p className="text-sm text-gray-400 font-medium">Inactive Employees</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Home className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">1,245</h3>
          <p className="text-sm text-gray-400 font-medium">Remote Workers</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Charts */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Employment Type Pie Chart */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Employment Type Distribution</h3>
                <p className="text-xs text-gray-400">Breakdown by employment type</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={EMPLOYMENT_TYPE_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {EMPLOYMENT_TYPE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {EMPLOYMENT_TYPE_DATA.map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="flex items-center justify-center mb-2">
                    <div className="w-4 h-4 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{item.value.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Department Headcount Bar Chart */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Department-wise Headcount</h3>
                <p className="text-xs text-gray-400">Employee distribution across departments</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DEPARTMENT_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Gender Ratio */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Gender Ratio</h3>
                <p className="text-xs text-gray-400">Workforce gender distribution</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={GENDER_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {GENDER_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Location Split */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Work Location</h3>
                <p className="text-xs text-gray-400">Remote vs On-site distribution</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Home className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Remote</p>
                    <p className="text-xs text-gray-400">Work from home</p>
                  </div>
                </div>
                <p className="text-xl font-bold text-gray-900">1,245</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">On-Site</p>
                    <p className="text-xs text-gray-400">Office location</p>
                  </div>
                </div>
                <p className="text-xl font-bold text-gray-900">2,737</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Layout className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-900">Hybrid</p>
                    <p className="text-xs text-gray-400">Flexible work</p>
                  </div>
                </div>
                <p className="text-xl font-bold text-gray-900">892</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Hiring & Recruitment Dashboard Component ---

const HiringRecruitmentDashboard: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Hiring & Recruitment</h1>
          <p className="text-gray-400 text-lg">Track growth and hiring efficiency</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Briefcase className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">4</h3>
          <p className="text-sm text-gray-400 font-medium">Open Positions</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">450</h3>
          <p className="text-sm text-gray-400 font-medium">Candidates in Pipeline</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">18</h3>
          <p className="text-sm text-gray-400 font-medium">Avg Time-to-Hire (Days)</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">$2,450</h3>
          <p className="text-sm text-gray-400 font-medium">Avg Cost-per-Hire</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Funnel & Trends */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Recruitment Funnel */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Recruitment Funnel</h3>
                <p className="text-xs text-gray-400">Stage-wise candidate breakdown</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={RECRUITMENT_FUNNEL_DATA} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis dataKey="stage" type="category" tick={{ fill: '#94a3b8', fontSize: 12 }} width={100} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="count" fill="#3b82f6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 space-y-3">
              {RECRUITMENT_FUNNEL_DATA.map((stage, idx) => {
                const percentage = (stage.count / RECRUITMENT_FUNNEL_DATA[0].count) * 100;
                return (
                  <div key={idx}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-bold text-gray-900">{stage.stage}</span>
                      <span className="text-sm font-bold text-gray-600">{stage.count} candidates</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-3">
                      <div 
                        className="bg-blue-600 h-3 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Time-to-Hire Trend */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Time-to-Hire Trend</h3>
                <p className="text-xs text-gray-400">Average days to hire over time</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={TIME_TO_HIRE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="days" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Open Positions & Metrics */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Open Positions Table */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Open Positions</h3>
                <p className="text-xs text-gray-400">Active job postings</p>
              </div>
            </div>
            <div className="space-y-4">
              {OPEN_POSITIONS.map((position, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-sm font-bold text-gray-900">{position.title}</h4>
                    <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-bold">
                      {position.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{position.department}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">ID: {position.id}</span>
                    <span className="text-sm font-bold text-blue-600">{position.applicants} applicants</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Key Metrics</h3>
                <p className="text-xs text-gray-400">Hiring performance indicators</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">OFFER ACCEPTANCE RATE</p>
                <p className="text-2xl font-bold text-gray-900">62.2%</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">CONVERSION RATE</p>
                <p className="text-2xl font-bold text-gray-900">6.2%</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">TOTAL HIRED (THIS MONTH)</p>
                <p className="text-2xl font-bold text-gray-900">28</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Enhanced Attendance & Leave Management Component ---

const AttendanceLeaveManagement: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Attendance & Leave</h1>
          <p className="text-gray-400 text-lg">Day-to-day workforce discipline</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">3,245</h3>
          <p className="text-sm text-gray-400 font-medium">Present Today</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <UserX className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">487</h3>
          <p className="text-sm text-gray-400 font-medium">Absent Today</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Calendar className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">250</h3>
          <p className="text-sm text-gray-400 font-medium">On Leave Today</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">89</h3>
          <p className="text-sm text-gray-400 font-medium">Late Check-ins</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Charts */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Leave Type Distribution */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Leave Type Distribution</h3>
                <p className="text-xs text-gray-400">Breakdown by leave type</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={LEAVE_TYPE_DATA}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {LEAVE_TYPE_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Enhanced Attendance Table */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Today's Attendance</h3>
                <p className="text-xs text-gray-400">Real-time attendance tracking</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-gray-400 text-xs uppercase tracking-wider">
                    <th className="pb-4 font-bold">Employee</th>
                    <th className="pb-4 font-bold">Status</th>
                    <th className="pb-4 font-bold">Check-in</th>
                    <th className="pb-4 font-bold">Location</th>
                    <th className="pb-4 font-bold">Leave Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {EMPLOYEES.map((emp, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center space-x-3">
                          <img src={`https://i.pravatar.cc/150?u=${emp.name}`} alt="" className="w-8 h-8 rounded-full" />
                          <span className="text-sm font-bold text-gray-900">{emp.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                          emp.status === 'On-Time' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-400'
                        }`}>
                          {emp.status === 'On-Time' ? 'Present' : 'Late'}
                        </span>
                      </td>
                      <td className="py-4 text-sm font-medium text-gray-900">{emp.scheduleIn}</td>
                      <td className="py-4">
                        <span className="text-xs px-2 py-1 bg-blue-50 text-blue-600 rounded-full font-bold">
                          {idx % 3 === 0 ? 'WFH' : idx % 3 === 1 ? 'Office' : 'Hybrid'}
                        </span>
                      </td>
                      <td className="py-4 text-sm font-bold text-gray-700">
                        {12 - (idx % 5)} days
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Stats */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Work-from-Home Count */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Work Location Today</h3>
                <p className="text-xs text-gray-400">Current work arrangement</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <Home className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-bold text-gray-900">Work from Home</span>
                </div>
                <p className="text-xl font-bold text-gray-900">1,245</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <Briefcase className="w-5 h-5 text-emerald-600" />
                  <span className="text-sm font-bold text-gray-900">Office</span>
                </div>
                <p className="text-xl font-bold text-gray-900">1,513</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div className="flex items-center space-x-3">
                  <Layout className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-bold text-gray-900">Hybrid</span>
                </div>
                <p className="text-xl font-bold text-gray-900">487</p>
              </div>
            </div>
          </div>

          {/* Leave Balance Stats */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Leave Balance</h3>
                <p className="text-xs text-gray-400">Average & outliers</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">AVERAGE LEAVE BALANCE</p>
                <p className="text-2xl font-bold text-gray-900">12.5 days</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">LOWEST BALANCE</p>
                <p className="text-2xl font-bold text-red-600">2 days</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">HIGHEST BALANCE</p>
                <p className="text-2xl font-bold text-emerald-600">28 days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Enhanced Payroll Overview Component ---

const PayrollOverview: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Payroll Overview</h1>
          <p className="text-gray-400 text-lg">Financial control & compliance</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">$4.31M</h3>
          <p className="text-sm text-gray-400 font-medium">Total Monthly Payroll</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">$156K</h3>
          <p className="text-sm text-gray-400 font-medium">Pending Payouts</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">+8.2%</h3>
          <p className="text-sm text-gray-400 font-medium">Payroll Variance (MoM)</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">$784K</h3>
          <p className="text-sm text-gray-400 font-medium">Total Deductions</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Charts */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Salary Split */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Salary Distribution</h3>
                <p className="text-xs text-gray-400">Breakdown by salary components</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SALARY_SPLIT_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => `$${(value / 1000).toFixed(0)}K`}
                  />
                  <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                    {SALARY_SPLIT_DATA.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Payroll Trend */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Payroll Cost Trend</h3>
                <p className="text-xs text-gray-400">Monthly payroll expenses</p>
              </div>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={PAYROLL_TREND_DATA}>
                  <defs>
                    <linearGradient id="colorPayroll" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => `$${(value / 1000000).toFixed(2)}M`}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="amount" 
                    stroke="#3b82f6" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorPayroll)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column: Breakdown */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Deductions Breakdown */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Deductions</h3>
                <p className="text-xs text-gray-400">PF, ESI, Tax breakdown</p>
              </div>
            </div>
            <div className="space-y-4">
              {DEDUCTIONS_DATA.map((item, idx) => (
                <div key={idx} className="p-4 bg-gray-50 rounded-2xl">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                    <span className="text-lg font-bold text-gray-900">${(item.amount / 1000).toFixed(0)}K</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{ 
                        width: `${(item.amount / DEDUCTIONS_DATA.reduce((sum, d) => sum + d.amount, 0)) * 100}%`,
                        backgroundColor: item.color
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Salary Components */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Salary Components</h3>
                <p className="text-xs text-gray-400">Breakdown by type</p>
              </div>
            </div>
            <div className="space-y-4">
              {SALARY_SPLIT_DATA.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-bold text-gray-900">{item.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-700">${(item.amount / 1000).toFixed(0)}K</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Compliance & Statutory Tracking Component ---

const ComplianceTracking: React.FC = () => {
  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Completed':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600" />;
      case 'Pending':
        return <Clock className="w-5 h-5 text-orange-600" />;
      case 'Alert':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      default:
        return <XCircle className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'Completed':
        return 'bg-emerald-50 text-emerald-600';
      case 'Pending':
        return 'bg-orange-50 text-orange-600';
      case 'Alert':
        return 'bg-red-50 text-red-600';
      default:
        return 'bg-gray-50 text-gray-600';
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Compliance & Statutory</h1>
          <p className="text-gray-400 text-lg">Avoid legal & financial risk</p>
        </div>
      </div>

      {/* Status Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">2</h3>
          <p className="text-sm text-gray-400 font-medium">Completed Filings</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">1</h3>
          <p className="text-sm text-gray-400 font-medium">Pending Filings</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">1</h3>
          <p className="text-sm text-gray-400 font-medium">Alerts</p>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-1">15</h3>
          <p className="text-sm text-gray-400 font-medium">Contracts Expiring</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Column: Compliance Status */}
        <div className="col-span-12 lg:col-span-8 space-y-8">
          {/* Compliance Status Table */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Compliance Status</h3>
                <p className="text-xs text-gray-400">PF, ESIC, TDS filing status</p>
              </div>
            </div>
            <div className="space-y-4">
              {COMPLIANCE_STATUS.map((item, idx) => (
                <div key={idx} className="p-6 bg-gray-50 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      {getStatusIcon(item.status)}
                      <div>
                        <h4 className="text-sm font-bold text-gray-900">{item.item}</h4>
                        <p className="text-xs text-gray-400">Due: {item.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      {item.daysRemaining > 0 && (
                        <span className="text-xs text-gray-500">{item.daysRemaining} days remaining</span>
                      )}
                      <span className={`px-4 py-2 rounded-full text-xs font-bold ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Document Expiry Alerts */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Document Expiry Alerts</h3>
                <p className="text-xs text-gray-400">Upcoming document renewals</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { name: 'Employee Contract - John Doe', type: 'Contract', expiry: '25 Jun 2024', days: 13 },
                { name: 'PF Registration Certificate', type: 'Certificate', expiry: '30 Jun 2024', days: 18 },
                { name: 'ESIC Registration', type: 'Registration', expiry: '15 Jul 2024', days: 33 },
              ].map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div>
                    <p className="text-sm font-bold text-gray-900">{doc.name}</p>
                    <p className="text-xs text-gray-400">{doc.type} • Expires: {doc.expiry}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    doc.days <= 15 ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {doc.days} days
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Quick Stats */}
        <div className="col-span-12 lg:col-span-4 space-y-8">
          {/* Policy Acknowledgements */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Policy Acknowledgements</h3>
                <p className="text-xs text-gray-400">Employee policy compliance</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">ACKNOWLEDGED</p>
                <p className="text-2xl font-bold text-emerald-600">3,745</p>
                <p className="text-xs text-gray-500 mt-1">94.1% of employees</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p className="text-xs text-gray-400 font-bold mb-1">PENDING</p>
                <p className="text-2xl font-bold text-orange-600">237</p>
                <p className="text-xs text-gray-500 mt-1">5.9% of employees</p>
              </div>
            </div>
          </div>

          {/* Contract Renewals */}
          <div className="bg-white p-8 rounded-[40px] shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Contract Renewals</h3>
                <p className="text-xs text-gray-400">Upcoming renewals this month</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { count: 5, period: 'This Week' },
                { count: 8, period: 'Next Week' },
                { count: 2, period: 'This Month' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <span className="text-sm font-bold text-gray-900">{item.period}</span>
                  <span className="text-xl font-bold text-blue-600">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Dashboard Components ---

const AttendanceReportHeatmap: React.FC = () => {
  const hours = ['11.00', '10.00', '09.30', '09.00', '08.30'];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  
  const gridData = [
    [1, 1, 2, 2, 3],
    [1, 3, 2, 3, 1],
    [3, 4, 3, 4, 3],
    [5, 4, 5, 4, 5],
    [5, 5, 4, 5, 4],
  ];

  const getShade = (val: number) => {
    switch(val) {
      case 1: return 'bg-blue-100';
      case 2: return 'bg-blue-200';
      case 3: return 'bg-blue-300';
      case 4: return 'bg-blue-500 shadow-lg scale-105';
      case 5: return 'bg-blue-600 shadow-xl scale-110';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold">Attendance Report</h3>
          <p className="text-xs text-gray-400">Real-time employee attendance report</p>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded-lg">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="grid grid-cols-[auto_1fr] gap-4">
        <div className="flex flex-col justify-between text-xs text-gray-400 h-64 pr-2">
          {hours.map(h => <span key={h}>{h}</span>)}
        </div>
        <div className="flex flex-col">
          <div className="grid grid-cols-5 gap-3 h-64">
            {gridData.map((row, i) => (
              <React.Fragment key={i}>
                {row.map((cell, j) => (
                  <div key={`${i}-${j}`} className={`rounded-md transition-all duration-300 ${getShade(cell)}`}></div>
                ))}
              </React.Fragment>
            ))}
          </div>
          <div className="grid grid-cols-5 gap-3 mt-4">
            {days.map(d => (
              <span key={d} className="text-center text-xs text-gray-400 font-medium">{d}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const CompanyJobLevels: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm h-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold">Company Job Levels</h3>
          <p className="text-xs text-gray-400">Job level distribution in your company</p>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded-lg">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      <div className="h-20 w-full flex space-x-1 mb-6">
        {Array.from({ length: 40 }).map((_, idx) => (
          <div 
            key={idx} 
            className={`flex-1 rounded-full ${idx < 15 ? 'bg-emerald-400' : idx < 32 ? 'bg-blue-600' : 'bg-blue-300'}`}
          />
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-4xl font-bold">3982 <span className="text-sm font-normal text-gray-400">Total employer and staff</span></h2>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400"></div>
            <span className="text-sm text-gray-600">Internship and Contract</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-semibold">789 People</span>
            <span className="text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-full font-bold">34%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-600"></div>
            <span className="text-sm text-gray-600">Staff</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-semibold">2110 People</span>
            <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-bold">53%</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-300"></div>
            <span className="text-sm text-gray-600">CEO and Director</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-semibold">382 People</span>
            <span className="text-xs bg-blue-50 text-blue-300 px-2 py-1 rounded-full font-bold">13%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EmployerAttendance: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm mt-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-2xl font-bold">Employer Attendance</h3>
          <p className="text-sm text-gray-400">Employee arrival details on this day</p>
        </div>
        <div className="flex space-x-2 bg-gray-50 p-1 rounded-xl">
          <button className="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow-md">Late Attendance</button>
          <button className="px-6 py-2 text-gray-400 text-sm font-medium">Day-Off Request</button>
          <button className="px-6 py-2 text-gray-400 text-sm font-medium">Time Tracker</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 text-sm border-b border-gray-50 pb-4">
              <th className="font-medium py-4">Employee ID</th>
              <th className="font-medium py-4">Full Name</th>
              <th className="font-medium py-4">Date</th>
              <th className="font-medium py-4">Schedule In</th>
              <th className="font-medium py-4">Schedule Out</th>
              <th className="font-medium py-4">Status</th>
              <th className="font-medium py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {EMPLOYEES.map((emp, idx) => (
              <tr key={idx} className="hover:bg-gray-50 transition-colors">
                <td className="py-4 text-sm font-medium text-gray-700">{emp.id}</td>
                <td className="py-4 text-sm font-semibold text-gray-900">{emp.name}</td>
                <td className="py-4 text-sm text-gray-600">{emp.date}</td>
                <td className="py-4 text-sm text-gray-900 font-medium">{emp.scheduleIn}</td>
                <td className="py-4 text-sm text-gray-600">{emp.scheduleOut}</td>
                <td className="py-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                    emp.status === 'On-Time' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-400'
                  }`}>
                    <span className={`w-2 h-2 rounded-full mr-2 ${emp.status === 'On-Time' ? 'bg-blue-500' : 'bg-red-400'}`}></span>
                    {emp.status}
                  </span>
                </td>
                <td className="py-4">
                  <button className="p-2 border border-gray-200 rounded-lg text-gray-400 hover:text-blue-600 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ task: Task }> = ({ task }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-50 flex flex-col justify-between min-h-[140px]">
    <h4 className="text-sm font-semibold text-gray-800 leading-snug mb-4">{task.title}</h4>
    <div className="flex justify-between items-end">
      <div>
        <p className="text-[10px] uppercase tracking-wider text-gray-400 mb-1">End In</p>
        <p className="text-xl font-bold">{task.endIn}</p>
      </div>
      <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-shadow shadow-lg">
        <ArrowUpRight className="w-5 h-5" />
      </button>
    </div>
  </div>
);

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-[1600px] mx-auto p-10">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 mb-2">Hello, Arthur Sjorgen</h1>
          <p className="text-gray-400 text-lg">It's Tuesday, 4 June 2024</p>
        </div>
        <div className="flex space-x-4">
          <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-sm font-semibold shadow-sm border border-gray-100 flex items-center hover:bg-gray-50">Create New Task</button>
          <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-sm font-semibold shadow-sm border border-gray-100 flex items-center hover:bg-gray-50">New Tracker</button>
          <button className="px-6 py-3 bg-white text-gray-900 rounded-2xl text-sm font-semibold shadow-sm border border-gray-100 flex items-center hover:bg-gray-50">Add Payroll</button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-xl font-bold">Company Performance</h3>
                <p className="text-xs text-gray-400">Company monthly analyzed performance</p>
              </div>
              <button className="p-1 hover:bg-gray-100 rounded-lg">
                <MoreHorizontal className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={PERFORMANCE_DATA}>
                  <PolarGrid stroke="#f1f5f9" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 500 }} />
                  <Radar name="Company" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.15} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {TASKS.map(task => <TaskCard key={task.id} task={task} />)}
          </div>
        </div>
        <div className="col-span-12 lg:col-span-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-fit">
            <CompanyJobLevels />
            <AttendanceReportHeatmap />
          </div>
          <EmployerAttendance />
        </div>
      </div>
    </div>
  );
};

// --- Main App Entry ---

export default function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-[#f3f4f6]">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main>
        {activeTab === 'Dashboard' && <Dashboard />}
        {activeTab === 'Employee Overview' && <EmployeeOverview />}
        {activeTab === 'Hiring & Recruitment' && <HiringRecruitmentDashboard />}
        {activeTab === 'Attendance & Leave' && <AttendanceLeaveManagement />}
        {activeTab === 'Payroll Overview' && <PayrollOverview />}
        {activeTab === 'Compliance' && <ComplianceTracking />}
        {activeTab === 'Application Offer' && <ApplicationOffer />}
        {activeTab === 'Employee Payroll' && <EmployeePayroll />}
        {!['Dashboard', 'Employee Overview', 'Hiring & Recruitment', 'Attendance & Leave', 'Payroll Overview', 'Compliance', 'Application Offer', 'Employee Payroll'].includes(activeTab) && (
          <div className="flex items-center justify-center h-[60vh]">
            <p className="text-gray-400 text-xl font-medium">Coming soon: {activeTab}</p>
          </div>
        )}
      </main>

      {/* Persistent Floating Action Button */}
      <div className="fixed bottom-10 right-10 flex flex-col items-center space-y-4">
        <button 
          className="w-14 h-14 bg-black text-white rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
          title="Add Something New"
        >
          <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
        </button>
      </div>
    </div>
  );
}
