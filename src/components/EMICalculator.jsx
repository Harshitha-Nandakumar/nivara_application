import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Share2, Download, Pencil } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend);

const EMICalculator = () => {
  const [amount, setAmount] = useState(320000);
  const [tenure, setTenure] = useState(3);
  const [interest, setInterest] = useState(7);

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const r = interest / 12 / 100;
    const n = tenure * 12;
    const emiCalc =
      (amount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);

    setEmi(Math.round(emiCalc));
    setTotalInterest(Math.round(emiCalc * n - amount));
    setTotalAmount(Math.round(emiCalc * n));
  }, [amount, interest, tenure]);

const chartData = {
  labels: ["Principal", "Interest"],
  datasets: [
    {
      data: [amount, totalInterest],

      // ✅ Updated fill colors (better contrast)
      backgroundColor: [
        "#f1d6db", // light muted red (principal)
        "#8b1d2c", // dark red (interest)
      ],

      // ❌ No borders at all
      borderWidth: 0,
    },
  ],
};



  const chartOptions = {
    cutout: "72%",
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          boxWidth: 8,
        },
      },
    },
  };

  return (
    <section className="py-24 bg-[#f7f2f4]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] border-4 border-[#8b1d2c] bg-[#ead9e1] p-10"
        >
          <h2 className="text-center text-3xl font-bold text-[#2b0f16] mb-12">
            EMI Calculator
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* LEFT CONTROLS */}
            <div className="space-y-10">
              {/* Loan Amount */}
              <div>
                <div className="flex justify-between mb-3">
                  <span className="font-medium text-gray-700">
                    Loan Amount (in Lakhs)
                  </span>
                  <span className="flex items-center gap-2 text-[#8b1d2c] font-semibold">
                    ₹ {(amount / 100000).toFixed(1)} Lakhs
                    <Pencil size={14} />
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="1000000"
                  step="10000"
                  value={amount}
                  onChange={(e) => setAmount(+e.target.value)}
                  className="w-full accent-[#8b1d2c]"
                />
              </div>

              {/* Tenure */}
              <div>
                <div className="flex justify-between mb-3">
                  <span className="font-medium text-gray-700">
                    Tenure (Years)
                  </span>
                  <span className="flex items-center gap-2 text-[#8b1d2c] font-semibold">
                    {tenure} Years <Pencil size={14} />
                  </span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={tenure}
                  onChange={(e) => setTenure(+e.target.value)}
                  className="w-full accent-[#8b1d2c]"
                />
              </div>

              {/* Interest */}
              <div>
                <div className="flex justify-between mb-3">
                  <span className="font-medium text-gray-700">
                    Interest Rate (p.a)
                  </span>
                  <span className="flex items-center gap-2 text-[#8b1d2c] font-semibold">
                    {interest}% <Pencil size={14} />
                  </span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="0.1"
                  value={interest}
                  onChange={(e) => setInterest(+e.target.value)}
                  className="w-full accent-[#8b1d2c]"
                />
              </div>

              <button className="mt-6 w-full bg-[#8b1d2c] text-white py-4 rounded-xl font-bold text-lg">
                Calculate EMI
              </button>
            </div>

            {/* RIGHT RESULT */}
            <div className="flex flex-col gap-8">
              {/* EMI BOX */}
              <div className="bg-[#e6d1d8] rounded-2xl p-6 border border-[#caa3b1]">
                <p className="text-sm text-gray-600 mb-2">EMI / month</p>
                <p className="text-3xl font-bold text-[#8b1d2c]">
                  ₹ {emi.toLocaleString()}
                </p>

                <div className="grid grid-cols-3 text-sm mt-6 gap-4 text-gray-700">
                  <div>
                    <p className="font-medium">Loan Amount</p>
                    <p>₹ {amount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="font-medium">Tenure</p>
                    <p>{tenure} Years</p>
                  </div>
                  <div>
                    <p className="font-medium">Interest</p>
                    <p>{interest}%</p>
                  </div>
                </div>
              </div>

              {/* CHART */}
              <div className="bg-[#f2e6eb] rounded-2xl p-6 flex flex-col items-center">
                <div className="w-56 h-56">
                  <Doughnut data={chartData} options={chartOptions} />
                </div>

                <div className="flex justify-between w-full mt-6 text-sm text-gray-700">
                  <span>Total Interest</span>
                  <span>₹ {totalInterest.toLocaleString()}</span>
                </div>
                <div className="flex justify-between w-full mt-2 font-semibold text-gray-900">
                  <span>Total Amount</span>
                  <span>₹ {totalAmount.toLocaleString()}</span>
                </div>

                <div className="flex gap-4 mt-6">
                  <button className="flex items-center gap-2 bg-[#8b1d2c] text-white px-6 py-3 rounded-xl">
                    <Share2 size={16} /> Share
                  </button>
                  <button className="flex items-center gap-2 bg-[#8b1d2c] text-white px-6 py-3 rounded-xl">
                    <Download size={16} /> Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EMICalculator;
