import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { inquiriesService } from '../services/inquiriesService.js'

export default function Inquiries() {
  const { user } = useAuth()
  const [inquiries, setInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadInquiries()
  }, [])

  async function loadInquiries() {
    setLoading(true)
    if (!user) {
      setLoading(false)
      return
    }
    try {
      const data = await inquiriesService.getInquiries(user.id, user.role)
      setInquiries(data)
    } catch (err) {
      setError('Unable to load your inquiries.')
    } finally {
      setLoading(false)
    }
  }

  async function updateStatus(inquiryId, status) {
    if (!user) return
    try {
      await inquiriesService.updateInquiryStatus(inquiryId, status, user.id)
      setInquiries((prev) => prev.map((i) => (i.id === inquiryId ? { ...i, status } : i)))
    } catch (err) {
      setError(err.message || 'Failed to update inquiry status.')
    }
  }

  const statusStyles = {
    pending: 'bg-slate-50 text-slate-700 ring-slate-200',
    accepted: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    rejected: 'bg-rose-50 text-rose-700 ring-rose-200',
  }

  if (loading) {
    return (
      <section className="bg-white py-24">
        <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-slate-500">Loading your inquiries...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Messages &amp; inquiries
          </h1>
          <p className="text-sm text-slate-500">
            Questions about your listings and messages you&apos;ve sent.
          </p>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        )}

        {inquiries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <p className="text-sm text-slate-500">No inquiries yet.</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {inquiries.map((inquiry) => (
              <div
                key={inquiry.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{inquiry.product_title}</h3>
                    <p className="text-xs text-slate-500">
                      Buyer: {inquiry.buyer_name}
                    </p>
                  </div>
                  <span className={[
                    'text-xs font-semibold ring-1 px-2.5 py-0.5 rounded',
                    statusStyles[inquiry.status] || statusStyles.pending,
                  ].join(' ')}>
                    {inquiry.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-3">
                  "{inquiry.message}"
                </p>
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{new Date(inquiry.created_at).toLocaleDateString()}</span>
                  {inquiry.status === 'pending' && (
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => updateStatus(inquiry.id, 'accepted')}
                        className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-100 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => updateStatus(inquiry.id, 'rejected')}
                        className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
                      >
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
