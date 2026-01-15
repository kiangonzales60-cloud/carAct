import React, { useState } from "react";
import PrimaryButton from "../components/primaryButton";
import Card from "../components/Card";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ Fixed modal open/close animation sequence
  const openModal = () => {
    setShowModal(true); // keeps modal in DOM
    setTimeout(() => setIsModalOpen(true), 10); // small delay for transition trigger
  };

  const closeModal = () => {
    setIsModalOpen(false); // triggers fade/scale out
    setTimeout(() => setShowModal(false), 500); // remove from DOM after animation
  };

  return (
    <div className="relative overflow-x-hidden text-gray-800">
      {/* Side Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white/95 backdrop-blur-2xl border-l border-sky-200 shadow-2xl shadow-sky-400/30 transition-transform duration-500 ease-in-out z-50 ${
          isPanelOpen ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
        }`}
      >
        <div className="p-6 space-y-4 transition-opacity duration-500">
          <h2 className="text-2xl font-bold text-sky-600">Exclusive Deals</h2>
          <p className="text-gray-600 text-sm">
            Explore the latest models and offers. Click the close button or outside to close this panel.
          </p>

          <div className="mt-4 space-y-3">
            <div className="p-4 bg-sky-50 rounded-xl border border-sky-200 hover:bg-sky-100 transition shadow-sm">
              <h3 className="font-semibold text-lg text-sky-700">BMW M Series</h3>
              <p className="text-gray-600 text-sm">High-performance luxury cars.</p>
            </div>
            <div className="p-4 bg-sky-50 rounded-xl border border-sky-200 hover:bg-sky-100 transition shadow-sm">
              <h3 className="font-semibold text-lg text-sky-700">Audi E-Tron</h3>
              <p className="text-gray-600 text-sm">Electric power with style.</p>
            </div>
            <div className="p-4 bg-sky-50 rounded-xl border border-sky-200 hover:bg-sky-100 transition shadow-sm">
              <h3 className="font-semibold text-lg text-sky-700">Mercedes AMG</h3>
              <p className="text-gray-600 text-sm">Dynamic performance redefined.</p>
            </div>
          </div>

          <button
            onClick={() => setIsPanelOpen(false)}
            className="mt-6 w-full py-2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white hover:from-sky-600 hover:to-cyan-600 rounded-xl transition shadow-lg"
          >
            Close Panel
          </button>
        </div>
      </div>

      {/* Overlay */}
      {(isPanelOpen || isModalOpen) && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-500"
          onClick={() => {
            setIsPanelOpen(false);
            closeModal();
          }}
        ></div>
      )}

      {/* ✅ Modal - fixed animation flow */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <div
            className={`absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${
              isModalOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeModal}
          ></div>

          {/* Modal content */}
          <div
            className={`relative bg-white/95 backdrop-blur-xl border border-sky-200 rounded-2xl shadow-2xl shadow-sky-400/40 p-8 max-w-lg w-full text-gray-800 z-50 transform transition-all duration-500 ease-in-out ${
              isModalOpen
                ? "scale-100 translate-y-0 opacity-100"
                : "scale-75 translate-y-6 opacity-0"
            }`}
          >
            <h2 className="text-2xl font-bold mb-4 text-center text-sky-600 drop-shadow">
              Modal Title
            </h2>
            <p className="mb-6 text-gray-600 text-center">
              This is your modal content area. You can put any text, image, or component here.
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-xl transition"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-sky-500 to-cyan-500 text-white hover:from-sky-600 hover:to-cyan-600 rounded-xl transition shadow-lg">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="pt-24 px-6 md:px-40">
        <section className="flex flex-col md:flex-row justify-between items-center gap-10 mb-20">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Drive Your Dreams with <span className="text-sky-500">SkyDrive</span>
            </h1>
            <p className="text-gray-600 text-lg">
              Experience luxury, performance, and innovation. Your journey to the perfect car starts here.
            </p>
            <div className="flex space-x-4">
              <PrimaryButton label="Order Now" onClick={() => navigate("/order")} />
              <PrimaryButton label="Open Modal" onClick={openModal} />
              <PrimaryButton label="Open Panel" onClick={() => setIsPanelOpen(true)} />
            </div>
          </div>

          <img
            src="images/car1.png"
            alt="Luxury Car"
            className="md:w-1/2 rounded-2xl shadow-2xl shadow-sky-400/50 hover:shadow-sky-500/70 transition-all duration-500 transform hover:scale-105 backdrop-blur-md border border-sky-200"
          />
        </section>

        {/* Cards */}
        <section className="mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12 text-gray-900">
            Why Choose <span className="text-sky-500">SkyDrive</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-sky-200 shadow-xl shadow-sky-300/40 hover:shadow-sky-400/60 transition-all duration-300 hover:-translate-y-2">
              <Card
                icon="speed"
                title={<span className="text-gray-900">Top Performance</span>}
                description={
                  <span className="text-gray-600">
                    Unleash unmatched speed and power with cutting-edge engineering for the ultimate driving experience.
                  </span>
                }
              />
            </div>

            <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-sky-200 shadow-xl shadow-cyan-300/40 hover:shadow-cyan-400/60 transition-all duration-300 hover:-translate-y-2">
              <Card
                icon="design"
                title={<span className="text-gray-900">Premium Design</span>}
                description={
                  <span className="text-gray-600">
                    Stunning aesthetics meet superior comfort in every meticulously crafted detail.
                  </span>
                }
              />
            </div>

            <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-md border border-sky-200 shadow-xl shadow-blue-300/40 hover:shadow-blue-400/60 transition-all duration-300 hover:-translate-y-2">
              <Card
                icon="power"
                title={<span className="text-gray-900">Powerful Experience</span>}
                description={
                  <span className="text-gray-600">
                    Advanced technology and raw power combine to deliver an unforgettable ride.
                  </span>
                }
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
