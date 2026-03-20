import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Gift, Phone, User, Send } from "lucide-react";
import { formatBanglaNumber } from "../utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden"
        >
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-emerald-800">{title}</h3>
              <button onClick={onClose} className="p-2 hover:bg-emerald-50 rounded-full transition-colors">
                <X className="w-6 h-6 text-emerald-600" />
              </button>
            </div>
            {children}
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export const UserInputModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
}> = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState("");

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="আপনার নাম লিখুন">
      <div className="space-y-6">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400" />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="আপনার নাম এখানে লিখুন..."
            className="w-full pl-12 pr-4 py-4 bg-emerald-50 border-2 border-emerald-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all text-lg"
          />
        </div>
        <button
          onClick={() => name.trim() && onSubmit(name)}
          disabled={!name.trim()}
          className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          <Send className="w-5 h-5" />
          জমা দিন
        </button>
      </div>
    </Modal>
  );
};

export const ResultModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  name: string;
  amount: number;
  onSubmitMobile: (mobile: string) => void;
}> = ({ isOpen, onClose, name, amount, onSubmitMobile }) => {
  const [mobile, setMobile] = useState("");

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="অভিনন্দন!">
      <div className="text-center space-y-6">
        <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Gift className="w-12 h-12 text-amber-600" />
        </div>
        <div>
          <p className="text-lg text-emerald-700 mb-1">প্রিয় {name},</p>
          <h2 className="text-4xl font-black text-emerald-900 mb-2">
            আপনি জিতেছেন {formatBanglaNumber(amount)} টাকা!
          </h2>
          <p className="text-emerald-600 italic">"রাজু ইসলাম"-এর পক্ষ থেকে ঈদ মোবারক!</p>
        </div>

        <div className="space-y-4 pt-4 border-t border-emerald-50">
          <p className="text-sm text-emerald-500 font-medium">আপনার বিকাশ/নগদ/রকেট নাম্বার দিন</p>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-emerald-400" />
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="01XXXXXXXXX"
              className="w-full pl-12 pr-4 py-4 bg-emerald-50 border-2 border-emerald-100 rounded-2xl focus:border-emerald-500 focus:outline-none transition-all text-lg"
            />
          </div>
          <button
            onClick={() => mobile.trim() && onSubmitMobile(mobile)}
            disabled={!mobile.trim()}
            className="w-full py-4 bg-amber-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-amber-200 hover:bg-amber-600 active:scale-95 transition-all"
          >
            সালামি গ্রহণ করুন
          </button>
        </div>
      </div>
    </Modal>
  );
};
