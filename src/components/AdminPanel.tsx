import React, { useState, useEffect } from "react";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import { Spin } from "../types";
import { formatBanglaNumber } from "../utils";
import { ADMIN_PASSWORD } from "../constants";
import { LogIn, Users, TrendingUp, DollarSign, Calendar, ArrowLeft } from "lucide-react";

export const AdminPanel: React.FC = () => {
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [spins, setSpins] = useState<Spin[]>([]);
  const [loading, setLoading] = useState(false);

  const goBack = () => {
    window.location.hash = "";
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      fetchSpins();
    } else {
      alert("ভুল পাসওয়ার্ড!");
    }
  };

  const fetchSpins = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, "spins"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const spinsData = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Spin[];
      setSpins(spinsData);
    } catch (error) {
      console.error("Error fetching spins:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-emerald-50 relative">
        <button 
          onClick={goBack}
          className="absolute top-6 left-6 p-3 bg-white text-emerald-600 rounded-2xl shadow-md hover:bg-emerald-50 transition-all flex items-center gap-2 font-bold"
        >
          <ArrowLeft className="w-5 h-5" />
          ফিরে যান
        </button>
        <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-2xl border border-emerald-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <LogIn className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-3xl font-bold text-emerald-900">অ্যাডমিন প্যানেল</h2>
            <p className="text-emerald-600">পাসওয়ার্ড দিয়ে লগইন করুন</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="পাসওয়ার্ড"
              className="w-full px-6 py-4 bg-emerald-50 border-2 border-emerald-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all text-lg"
            />
            <button
              type="submit"
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-emerald-700 active:scale-95 transition-all"
            >
              লগইন
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalAmount = spins.reduce((acc, spin) => acc + spin.amount, 0);

  return (
    <div className="min-h-screen bg-emerald-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={goBack}
              className="p-3 bg-white text-emerald-600 rounded-2xl shadow-md hover:bg-emerald-50 transition-all"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-4xl font-black text-emerald-900">সালামি ড্যাশবোর্ড</h1>
              <p className="text-emerald-600">সব ইউজার এবং তাদের সালামি লিস্ট</p>
            </div>
          </div>
          <button
            onClick={fetchSpins}
            className="px-6 py-3 bg-white text-emerald-600 border-2 border-emerald-100 rounded-2xl font-bold hover:bg-emerald-50 transition-all flex items-center gap-2"
          >
            রিফ্রেশ করুন
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center">
              <Users className="w-6 h-6 text-emerald-600" />
            </div>
            <div>
              <p className="text-sm text-emerald-500 font-medium">মোট ইউজার</p>
              <p className="text-2xl font-bold text-emerald-900">{formatBanglaNumber(spins.length)} জন</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <p className="text-sm text-amber-500 font-medium">মোট সালামি</p>
              <p className="text-2xl font-bold text-emerald-900">{formatBanglaNumber(totalAmount)} টাকা</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-emerald-100 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-blue-500 font-medium">গড় সালামি</p>
              <p className="text-2xl font-bold text-emerald-900">
                {formatBanglaNumber(Math.round(totalAmount / (spins.length || 1)))} টাকা
              </p>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-3xl shadow-xl border border-emerald-100 overflow-hidden overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-600 text-white">
                <th className="p-6 font-bold">নাম</th>
                <th className="p-6 font-bold">সালামি</th>
                <th className="p-6 font-bold">মোবাইল</th>
                <th className="p-6 font-bold">সময়</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-50">
              {loading ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-emerald-400">লোড হচ্ছে...</td>
                </tr>
              ) : spins.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-12 text-center text-emerald-400">কোন ডাটা পাওয়া যায়নি।</td>
                </tr>
              ) : (
                spins.map((spin) => (
                  <tr key={spin.id} className="hover:bg-emerald-50 transition-colors">
                    <td className="p-6 font-medium text-emerald-900">{spin.userName}</td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full font-bold">
                        {formatBanglaNumber(spin.amount)} টাকা
                      </span>
                    </td>
                    <td className="p-6 text-emerald-600 font-mono">{spin.mobile || "দেওয়া হয়নি"}</td>
                    <td className="p-6 text-emerald-400 text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(spin.createdAt).toLocaleString("bn-BD")}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
