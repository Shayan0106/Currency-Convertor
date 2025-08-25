import { useState } from "react"
import React from "react"
import useCurrencyInfo from "./hooks/useCurrencyInfo.js"
import InputBox from "./components/InputBox.jsx"

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo || {})

  const swap = () => {
    setFrom(to)
    setTo(from)
  }

  const convert = () => {
    if (currencyInfo && currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to])
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    convert()
  }

  return (
    <div className="relative min-h-screen w-full flex justify-center items-center">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.pexels.com/photos/31130501/pexels-photo-31130501.jpeg')",
        }}
      ></div>

      {/* Foreground Card */}
      <div className="w-full max-w-md p-5 bg-white/70 backdrop-blur-md rounded-2xl shadow-lg relative z-10">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <InputBox
              label="From"
              amount={amount}
              currencyOptions={options}
              onAmountChange={(val) => setAmount(val)}
              onCurrencyChange={(currency) => setFrom(currency)}
              selectCurrency={from}
            />
          </div>

          <div className="flex justify-center mb-4">
            <button
              type="button"
              onClick={swap}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md"
            >
              Swap
            </button>
          </div>

          <div className="mb-4">
            <InputBox
              label="To"
              amount={convertedAmount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold"
          >
            Convert {from.toUpperCase()} to {to.toUpperCase()}
          </button>
        </form>
      </div>
    </div>
  )
}

export default App
