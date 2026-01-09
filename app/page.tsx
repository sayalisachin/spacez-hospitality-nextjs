'use client'

import { useState } from 'react'

export default function OffersPage() {
  const [activeTab, setActiveTab] = useState<'sitewide' | 'payment'>('sitewide')
  const [isSignedIn, setIsSignedIn] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const showSuccess = (message: string) => {
    setSuccessMessage(message)
    setTimeout(() => setSuccessMessage(null), 3000)
  }

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code)
    showSuccess(`Coupon code "${code}" copied to clipboard!`)
  }

  const handleSignIn = () => {
    setIsSignedIn(true)
    showSuccess('Successfully signed in!')
  }

  const handleClaimGiftCards = () => {
    showSuccess('Gift cards claimed successfully!')
  }

  const handleCollect = (offer: string) => {
    showSuccess(`${offer} offer collected successfully!`)
  }

  const sitewideOffers = [
    {
      code: 'LONGSTAY',
      title: 'LONGSTAY',
      description: 'Get upto 20% off when you book for 3 days or more and 25% off when you book for 30 days or more.',
      discount: '₹1,500',
      type: 'Flat off'
    },
    {
      code: 'EARLYBIRD',
      title: 'EARLYBIRD',
      description: 'Get upto 20% off when you book for 3 days or more and 25% off when you book for 30 days or more.',
      discount: '₹3,000',
      type: 'Flat off'
    },
    {
      code: 'RUSHDEAL',
      title: 'RUSHDEAL',
      description: '15% off when you book for 3 days or more and 20% off when you book for 30 days or more.',
      discount: 'Flat 10%',
      type: 'Flat 10%'
    }
  ]

  const paymentOffers = [
    {
      bank: 'MYNTRA',
      discount: '₹1,500',
      description: 'Get this gift voucher on booking above ₹6000',
      logo: 'M'
    },
    {
      bank: 'MANHER',
      discount: '₹10,000',
      description: 'Get this gift voucher on booking above ₹8000',
      logo: 'M'
    },
    {
      bank: 'HDFC BANK',
      discount: '15% OFF',
      description: 'Get 15% off on booking above ₹5100',
      logo: 'H'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {successMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {successMessage}
        </div>
      )}

      <header className="bg-white border-b sticky top-0 z-40">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <div className="w-8 h-8 flex items-center justify-center">
            
          </div>
          <div className="text-xl font-bold tracking-widest">SPACEZ</div>
          <div className="w-8 h-8 flex items-center justify-center">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            
          </div>
        </div>
      </header>

      
      <main className="max-w-md mx-auto bg-white min-h-screen pb-20">
        
        <div className="p-4 border-b">
          <h1 className="text-2xl font-bold mb-2">Offers</h1>
          <p className="text-gray-600 text-sm">
            {isSignedIn 
              ? 'Sign in to get exclusive additional rewards' 
              : 'Sign in to get exclusive benefits'}
          </p>
        </div>

        {/* Sign In Button (shown when not signed in) */}
        {!isSignedIn && (
          <div className="p-4">
            <button
              onClick={handleSignIn}
              className="w-full bg-[#D87449] hover:bg-[#c26438] text-white py-3 rounded-md font-medium transition-colors"
            >
              Sign In
            </button>
          </div>
        )}

        
        
        <div className="flex border-b px-4 mt-2">
            <button>
          
            Coupons
          </button>
          <button
            onClick={() => setActiveTab('sitewide')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'sitewide'
                ? 'border-[#D87449] text-[#D87449]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Giftcards
          </button>
          <button
            onClick={() => setActiveTab('payment')}
            className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === 'payment'
                ? 'border-[#D87449] text-[#D87449]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Payment Offers
          </button>
        </div>

        
        {activeTab === 'sitewide' && (
          <div className="p-4">
            <h2 className="font-semibold mb-4">Sitewide coupons:</h2>
            
            
            <div className="space-y-4 mb-6">
              {sitewideOffers.map((offer, index) => (
                <div key={index} className="border rounded-lg overflow-hidden">
                  <div className="flex">
                    
                    <div className="bg-[#D87449] text-white w-24 flex flex-col items-center justify-center p-3">
                      <div className="text-2xl font-bold mb-1">{offer.discount}</div>
                      <div className="text-xs">{offer.type}</div>
                    </div>
                    
                    
                    <div className="flex-1 p-3">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-lg">{offer.title}</h3>
                        <button
                          onClick={() => handleCopy(offer.code)}
                          className="flex items-center gap-1 text-[#D87449] text-sm font-medium hover:text-[#c26438] transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          Copy
                        </button>
                      </div>
                      <p className="text-xs text-gray-600 mb-2">{offer.description}</p>
                      <button className="text-[#D87449] text-xs font-medium hover:underline">
                        Read more
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            
            <div className="mt-8">
              <h2 className="font-semibold mb-4">Bonus gift cards:</h2>
              <p className="text-sm text-gray-600 mb-4">Collect multiple of these</p>
              
              <div className="flex gap-3 mb-4">
                <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-white rounded-lg p-4 flex-1 flex flex-col items-center justify-center">
                  <div className="text-xs mb-1">Assured vouchers up to</div>
                  <div className="text-2xl font-bold">₹1000</div>
                  <div className="text-xs mt-1">on booking</div>
                </div>
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-4 flex-1 flex flex-col items-center justify-center">
                  <div className="text-xs mb-1">Assured vouchers up to</div>
                  <div className="text-2xl font-bold">₹500</div>
                  <div className="text-xs mt-1">on booking</div>
                </div>
              </div>

              <button
                onClick={handleClaimGiftCards}
                className="w-full bg-[#D87449] hover:bg-[#c26438] text-white py-3 rounded-md font-medium transition-colors"
              >
                Claim gift cards →
              </button>
            </div>

            
            <div className="mt-8">
              <h2 className="font-semibold mb-4">Payment offers:</h2>
              <p className="text-sm text-gray-600 mb-4">
                Save more on your bookings,<br />
                <span className="font-semibold">upto 15% off</span> on select payment methods
              </p>
              <button
                onClick={() => setActiveTab('payment')}
                className="w-full bg-[#D87449] hover:bg-[#c26438] text-white py-3 rounded-md font-medium transition-colors"
              >
                Explore offers →
              </button>
            </div>
          </div>
        )}

       
        {activeTab === 'payment' && (
          <div className="p-4">
            <h2 className="font-semibold mb-4">Payment offers:</h2>
            
            <div className="space-y-4">
              {paymentOffers.map((offer, index) => (
                <div key={index} className="border rounded-lg overflow-hidden">
                  <div className="flex">
                    
                    <div className={`text-white w-24 flex flex-col items-center justify-center p-3 ${
                      index === 0 ? 'bg-pink-600' : index === 1 ? 'bg-black' : 'bg-blue-600'
                    }`}>
                      <div className="w-12 h-12 bg-white rounded flex items-center justify-center mb-2">
                        {index === 2 ? (
                          <div className="w-10 h-6 bg-blue-800 flex items-center justify-center">
                            <span className="text-white text-xs font-bold">HDFC</span>
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-gray-800">{offer.logo}</span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-center">{offer.discount}</div>
                    </div>
                    
                    
                    <div className="flex-1 p-3 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold mb-2">{offer.bank}</h3>
                        <p className="text-xs text-gray-600 mb-2">{offer.description}</p>
                        <button className="text-[#D87449] text-xs font-medium hover:underline">
                          Read more
                        </button>
                      </div>
                      <button
                        onClick={() => handleCollect(offer.bank)}
                        className="mt-2 text-[#D87449] text-sm font-medium hover:text-[#c26438] transition-colors text-right"
                      >
                        Collect
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t max-w-md mx-auto">
        <div className="flex justify-around items-center py-3">
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#D87449] transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <span className="text-xs">explore</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-[#D87449] transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            <span className="text-xs font-medium">Offers</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#D87449] transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            <span className="text-xs">Bookings</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#D87449] transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
            </svg>
            <span className="text-xs">Wishlist</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#D87449] transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-xs">Sign in</span>
          </button>
        </div>
      </nav>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translate(-50%, -20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  )
}
