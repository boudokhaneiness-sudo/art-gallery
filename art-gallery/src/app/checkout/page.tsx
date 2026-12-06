'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter, useSearchParams } from 'next/navigation';
import { cn, formatPrice } from '@/lib/utils';
import {
  CreditCard, User, Mail, MapPin, Phone, Shield, Truck,
  CheckCircle, XCircle, Loader2, ArrowRight, Lock, ChevronRight,
  AppleLogo, Chrome, HelpCircle, AlertCircle
} from 'lucide-react';

const STEPS = [
  { id: 'details', label: 'التفاصيل', icon: User },
  { id: 'shipping', label: 'الشحن', icon: Truck },
  { id: 'payment', label: 'الدفع', icon: CreditCard },
  { id: 'confirm', label: 'تأكيد', icon: CheckCircle },
] as const;

const MOCK_CART = [
  {
    id: '1',
    title: 'همسات الصحراء',
    artist: 'أحمد السعدي',
    price: 15000,
    image: '/artworks/desert-whispers.jpg',
    quantity: 1,
  },
  {
    id: '2',
    title: 'أحلام اليقظة',
    artist: 'نورة القحطاني',
    price: 9500,
    compareAtPrice: 12000,
    image: '/artworks/daydreams.jpg',
    quantity: 1,
  },
];

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState<typeof STEPS[number]['id']>('details');
  const [formData, setFormData] = useState({
    // Contact
    email: '',
    phone: '',
    // Shipping
    fullName: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'SA',
    phone: '',
    // Billing (same as shipping by default)
    sameAsShipping: true,
    billingFullName: '',
    billingAddressLine1: '',
    billingAddressLine2: '',
    billingCity: '',
    billingState: '',
    billingPostalCode: '',
    billingCountry: 'SA',
    // Payment
    paymentMethod: 'card',
    cardNumber: '',
    cardExpiry: '',
    cardCvc: '',
    cardName: '',
    saveCard: false,
    // Options
    shippingMethod: 'standard',
    addInsurance: true,
    giftMessage: '',
    termsAccepted: false,
    marketingOptIn: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [orderId, setOrderId] = useState('');

  const currentStepIndex = STEPS.findIndex(s => s.id === currentStep);
  const cart = MOCK_CART;
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = cart.reduce((sum, item) => sum + ((item.compareAtPrice || item.price) - item.price) * item.quantity, 0);
  const shipping = formData.shippingMethod === 'express' ? 150 : 0;
  const insurance = formData.addInsurance ? subtotal * 0.02 : 0;
  const tax = (subtotal - discount + shipping + insurance) * 0.15;
  const total = subtotal - discount + shipping + insurance + tax;

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validateStep = (step: string): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 'details') {
      if (!formData.email.trim()) newErrors.email = 'البريد الإلكتروني مطلوب';
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'بريد إلكتروني غير صالح';
      if (!formData.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب';
    }

    if (step === 'shipping') {
      if (!formData.fullName.trim()) newErrors.fullName = 'الاسم الكامل مطلوب';
      if (!formData.addressLine1.trim()) newErrors.addressLine1 = 'العنوان مطلوب';
      if (!formData.city.trim()) newErrors.city = 'المدينة مطلوبة';
      if (!formData.postalCode.trim()) newErrors.postalCode = 'الرمز البريدي مطلوب';
      if (!formData.phone.trim()) newErrors.phone = 'رقم الهاتف مطلوب';
    }

    if (step === 'payment') {
      if (formData.paymentMethod === 'card') {
        if (!formData.cardNumber.replace(/\s/g, '')) newErrors.cardNumber = 'رقم البطاقة مطلوب';
        else if (formData.cardNumber.replace(/\s/g, '').length < 16) newErrors.cardNumber = 'رقم بطاقة غير صالح';
        if (!formData.cardExpiry) newErrors.cardExpiry = 'تاريخ الانتهاء مطلوب';
        else if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) newErrors.cardExpiry = 'تنسيق غير صالح (MM/YY)';
        if (!formData.cardCvc) newErrors.cardCvc = 'رمز CVV مطلوب';
        else if (formData.cardCvc.length < 3) newErrors.cardCvc = 'رمز CVV غير صالح';
        if (!formData.cardName.trim()) newErrors.cardName = 'الاسم على البطاقة مطلوب';
      }
      if (!formData.termsAccepted) newErrors.termsAccepted = 'يجب الموافقة على الشروط والأحكام';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      const nextIndex = currentStepIndex + 1;
      if (nextIndex < STEPS.length) setCurrentStep(STEPS[nextIndex].id);
    }
  };

  const prevStep = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) setCurrentStep(STEPS[prevIndex].id);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;
    setProcessing(true);
    await new Promise(r => setTimeout(r, 3000)); // Simulate payment processing
    const newOrderId = `AG-${Date.now().toString(36).toUpperCase()}`;
    setOrderId(newOrderId);
    setProcessing(false);
    setCompleted(true);
    setCurrentStep('confirm');
  };

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const groups = digits.match(/.{1,4}/g) || [];
    return groups.join(' ');
  };

  const formatExpiry = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length >= 2) {
      return digits.slice(0, 2) + '/' + digits.slice(2, 4);
    }
    return digits;
  };

  if (completed) {
    return (
      <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="w-full max-w-2xl bg-white dark:bg-gallery-900 rounded-2xl shadow-gallery-xl p-8 text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="heading-2 text-gallery-900 dark:text-gallery-100 mb-4">تم تأكيد طلبك!</h1>
          <p className="text-gallery-600 dark:text-gallery-400 mb-8">
            شكراً لشرائك. تم إنشاء طلبك بنجاح وسيتم إرساله بأسرع وقت ممكن.
          </p>
          <div className="bg-gallery-50 dark:bg-gallery-800 rounded-xl p-6 mb-8 text-right">
            <p className="font-mono text-lg text-gallery-900 dark:text-gallery-100">{orderId}</p>
            <p className="text-sm text-gallery-500 mt-1">رقم الطلب</p>
          </div>
          <div className="space-y-3 text-sm text-gallery-500">
            <p>تم إرسال تأكيد إلى <span className="font-medium">{formData.email}</span></p>
            <p>يمكنك تتبع طلبك من <a href="/dashboard" className="text-accent-gold hover:underline">لوحة التحكم</a></p>
          </div>
          <div className="mt-8 flex gap-3">
            <button onClick={() => router.push('/dashboard')} className="btn-accent flex-1">
              عرض الطلب
              <ArrowRight className="w-5 h-5" />
            </button>
            <button onClick={() => router.push('/shop')} className="btn-outline flex-1">
              مواصلة التسوق
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gallery-50 dark:bg-gallery-950">
      {/* Progress Header */}
      <header className="sticky top-16 md:top-20 z-30 bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl border-b border-gallery-200 dark:border-gallery-800">
        <div className="container px-4 md:px-8 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="relative">
              <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-gallery-200 dark:bg-gallery-700" />
              <div className="relative flex items-center justify-between">
                {STEPS.map((step, i) => (
                  <div
                    key={step.id}
                    className={cn(
                      'relative flex flex-col items-center gap-2 transition-all duration-300',
                      i < currentStepIndex ? 'text-green-500' :
                      i === currentStepIndex ? 'text-accent-gold' :
                      'text-gallery-400'
                    )}
                  >
                    <div className={cn(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300',
                      i < currentStepIndex
                        ? 'bg-green-500 border-green-500 text-white'
                        : i === currentStepIndex
                        ? 'bg-white dark:bg-gallery-900 border-accent-gold text-accent-gold'
                        : 'bg-white dark:bg-gallery-900 border-gallery-300 dark:border-gallery-700 text-gallery-400'
                    )}>
                      {i < currentStepIndex ? <CheckCircle className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                    </div>
                    <span className="text-xs font-medium whitespace-nowrap hidden sm:block">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="py-8 md:py-16">
        <div className="container px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.form
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={e => { e.preventDefault(); nextStep(); }}
                  className="space-y-8"
                >
                  {/* STEP 1: CONTACT DETAILS */}
                  {currentStep === 'details' && (
                    <div className="card p-6 space-y-6">
                      <div>
                        <h2 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">معلومات الاتصال</h2>
                        <p className="text-gallery-500">سنرسل تأكيد الطلب والتحديثات إلى هذا البريد الإلكتروني</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="form-group">
                          <label className="label">البريد الإلكتروني *</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                            <input
                              type="email"
                              value={formData.email}
                              onChange={e => updateField('email', e.target.value)}
                              className={cn('input pl-12', errors.email && 'input-error')}
                              placeholder="you@example.com"
                              autoComplete="email"
                            />
                          </div>
                          {errors.email && <p className="form-error">{errors.email}</p>}
                        </div>

                        <div className="form-group">
                          <label className="label">رقم الهاتف *</label>
                          <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={e => updateField('phone', e.target.value)}
                              className={cn('input pl-12', errors.phone && 'input-error')}
                              placeholder="+966 50 123 4567"
                              autoComplete="tel"
                            />
                          </div>
                          {errors.phone && <p className="form-error">{errors.phone}</p>}
                        </div>
                        <div className="form-group">
                          <label className="label">الموقع الإلكتروني</label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                            <input
                              type="email"
                              value={formData.email}
                              onChange={e => updateField('email', e.target.value)}
                              className={cn('input pl-12', errors.email && 'input-error')}
                              placeholder="you@example.com"
                              autoComplete="email"
                            />
                          </div>
                          {errors.email && <p className="form-error">{errors.email}</p>}
                        </div>
                      </div>

                      {/* STEP 2: SHIPPING */}
                      {currentStep === 'shipping' && (
                        <div className="card p-6 space-y-6">
                          <h2 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">عنوان الشحن</h2>

                          <div className="form-group">
                            <label className="label">الاسم الكامل *</label>
                            <input
                              type="text"
                              value={formData.fullName}
                              onChange={e => updateField('fullName', e.target.value)}
                              className={cn('input', errors.fullName && 'input-error')}
                              placeholder="أحمد محمد السعدي"
                              autoComplete="name"
                            />
                            {errors.fullName && <p className="form-error">{errors.fullName}</p>}
                          </div>

                          <div className="form-group">
                            <label className="label">العنوان *</label>
                            <input
                              type="text"
                              value={formData.addressLine1}
                              onChange={e => updateField('addressLine1', e.target.value)}
                              className={cn('input', errors.addressLine1 && 'input-error')}
                              placeholder="اسم الشارع، رقم المبنى، الشقة"
                              autoComplete="street-address"
                            />
                            {errors.addressLine1 && <p className="form-error">{errors.addressLine1}</p>}
                          </div>

                          <div className="form-group">
                            <label className="label">العنوان الإضافي</label>
                            <input
                              type="text"
                              value={formData.addressLine2}
                              onChange={e => updateField('addressLine2', e.target.value)}
                              className="input"
                              placeholder="حي، معلم قريب، تعليمات التوصيل"
                              autoComplete="address-line2"
                          />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div className="form-group">
                            <label className="label">المدينة *</label>
                            <input
                              type="text"
                              value={formData.city}
                              onChange={e => updateField('city', e.target.value)}
                              className={cn('input', errors.city && 'input-error')}
                              placeholder="الرياض"
                              autoComplete="address-level2"
                            />
                            {errors.city && <p className="form-error">{errors.city}</p>}
                          </div>

                          <div className="form-group">
                            <label className="label">المنطقة/الولاية</label>
                            <input
                              type="text"
                              value={formData.state}
                              onChange={e => updateField('state', e.target.value)}
                              className="input"
                              placeholder="منطقة الرياض"
                              autoComplete="address-level1"
                            />
                          </div>

                          <div className="form-group">
                            <label className="label">الرمز البريدي *</label>
                            <input
                              type="text"
                              value={formData.postalCode}
                              onChange={e => updateField('postalCode', e.target.value)}
                              className={cn('input', errors.postalCode && 'input-error')}
                              placeholder="12345"
                              autoComplete="postal-code"
                            />
                            {errors.postalCode && <p className="form-error">{errors.postalCode}</p>}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="form-group">
                            <label className="label">الدولة *</label>
                            <select
                              value={formData.country}
                              onChange={e => updateField('country', e.target.value)}
                              className={cn('select', errors.country && 'input-error')}
                              autoComplete="country"
                            >
                              <option value="SA">السعودية</option>
                              <option value="AE">الإمارات</option>
                              <option value="KW">الكويت</option>
                              <option value="QA">قطر</option>
                              <option value="BH">البحرين</option>
                              <option value="OM">عمان</option>
                            </select>
                          </div>

                          <div className="form-group">
                            <label className="label">رقم الهاتف *</label>
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={e => updateField('phone', e.target.value)}
                              className={cn('input', errors.phone && 'input-error')}
                              placeholder="+966 50 123 4567"
                              autoComplete="tel"
                            />
                            {errors.phone && <p className="form-error">{errors.phone}</p>}
                          </div>
                        </div>

                        {/* Shipping Method */}
                        {currentStep === 'shipping' && (
                          <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                            <h3 className="font-medium text-gallery-900 dark:text-gallery-100 mb-4">طريقة الشحن</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {[
                                { id: 'standard', name: 'شحن قياسي', time: '5-7 أيام عمل', price: 0, features: ['تتبع الشحنة', 'تأمين أساسي'] },
                                { id: 'express', name: 'شحن سريع', time: '1-3 أيام عمل', price: 150, features: ['تتبع أولوي', 'تأمين كامل', 'توصيل للباب'] },
                              ].map(method => (
                                <label
                                  key={method.id}
                                  className={cn(
                                    'relative p-4 rounded-xl border-2 cursor-pointer transition-all',
                                    formData.shippingMethod === method.id
                                      ? 'border-accent-gold bg-accent-gold/5'
                                      : 'border-gallery-200 dark:border-gallery-700 hover:border-accent-gold/50'
                                  )}
                                >
                                  <input
                                    type="radio"
                                    name="shippingMethod"
                                    value={method.id}
                                    checked={formData.shippingMethod === method.id}
                                    onChange={e => updateField('shippingMethod', e.target.value)}
                                    className="sr-only"
                                  />
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <div className="flex items-center gap-2 mb-1">
                                        <span className="font-medium text-gallery-900 dark:text-gallery-100">{method.name}</span>
                                        {method.price > 0 && (
                                          <span className="px-2 py-0.5 bg-accent-gold text-charcoal text-xs rounded-full">{formatPrice(method.price)}</span>
                                        )}
                                      </div>
                                      <p className="text-sm text-gallery-500">{method.time}</p>
                                      <ul className="text-xs text-gallery-500 mt-2 space-y-1">
                                        {method.features.map((f, i) => <li key={i} className="flex items-center gap-1"><CheckCircle className="w-3 h-3 text-green-500" />{f}</li>)}
                                      </ul>
                                    </div>
                                    <div className={cn(
                                      'w-6 h-6 rounded-full border-2 flex items-center justify-center',
                                      formData.shippingMethod === method.id
                                        ? 'border-accent-gold bg-accent-gold'
                                        : 'border-gallery-300 dark:border-gallery-600'
                                    )}>
                                      {formData.shippingMethod === method.id && <CheckCircle className="w-3 h-3 text-charcoal" />}
                                    </div>
                                  </div>
                                </label>
                              ))}
                            </div>
                          </div>

                          {/* Insurance */}
                          {currentStep === 'shipping' && (
                            <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                              <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={formData.addInsurance}
                                  onChange={e => updateField('addInsurance', e.target.checked)}
                                  className="checkbox mt-1"
                                />
                                <div>
                                  <p className="font-medium text-gallery-900 dark:text-gallery-100">تأمين إضافي على الشحنة</p>
                                  <p className="text-sm text-gallery-500 mb-4">حماية كاملة ضد الكسر، الفقد، أو التلف أثناء الشحن ({formatPrice(insurance)})</p>
                                </div>
                              </label>
                            </div>

                            {/* Gift Message */}
                            {currentStep === 'shipping' && (
                              <div className="form-group">
                                <label className="label">رسالة هدية (اختياري)</label>
                                <textarea
                                  value={formData.giftMessage}
                                  onChange={e => updateField('giftMessage', e.target.value)}
                                  className="textarea"
                                  rows={3}
                                  placeholder="أضف رسالة شخصية إذا كانت الهدية لشخص آخر..."
                                />
                              </div>
                            )}
                          )}

                          {/* STEP 3: PAYMENT */}
                          {currentStep === 'payment' && (
                            <div className="card p-6 space-y-6">
                              <h2 className="heading-4 text-gallery-900 dark:text-gallery-100 mb-2">طريقة الدفع</h2>

                              {/* Payment Methods */}
                              <div className="space-y-3">
                                {[
                                  { id: 'card', name: 'بطاقة ائتمان / مدى', icon: CreditCard, desc: 'Visa، Mastercard، مدى، Apple Pay' },
                                  { id: 'apple_pay', name: 'Apple Pay', icon: AppleLogo, desc: 'دفع سريع وآمن عبر Apple Pay' },
                                  { id: 'bank_transfer', name: 'تحويل بنكي', icon: Chrome, desc: 'تحويل Benكي مباشر (قد يستغرق 1-2 يوم)' },
                                ].map(method => (
                                  <label
                                    key={method.id}
                                    className={cn(
                                      'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                                      formData.paymentMethod === method.id
                                        ? 'border-accent-gold bg-accent-gold/5'
                                        : 'border-gallery-200 dark:border-gallery-700 hover:border-accent-gold/50'
                                    )}
                                  >
                                    <input
                                      type="radio"
                                      name="paymentMethod"
                                      value={method.id}
                                      checked={formData.paymentMethod === method.id}
                                      onChange={e => updateField('paymentMethod', e.target.value)}
                                      className="sr-only"
                                    />
                                    <method.icon className={cn('w-6 h-6', method.id === 'apple_pay' ? 'text-black dark:text-white' : 'text-accent-gold')} />
                                    <div className="flex-1">
                                      <p className="font-medium text-gallery-900 dark:text-gallery-100">{method.name}</p>
                                      <p className="text-sm text-gallery-500">{method.desc}</p>
                                    </div>
                                    <div className={cn(
                                      'w-6 h-6 rounded-full border-2 flex items-center justify-center',
                                      formData.paymentMethod === method.id
                                        ? 'border-accent-gold bg-accent-gold'
                                        : 'border-gallery-300 dark:border-gallery-600'
                                    )}>
                                      {formData.paymentMethod === method.id && <CheckCircle className="w-3 h-3 text-charcoal" />}
                                    </div>
                                  </label>
                                ))}
                              </div>

                              {/* Card Form */}
                              {formData.paymentMethod === 'card' && (
                                <AnimatePresence>
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="pt-4 space-y-4"
                                  >
                                    <div className="form-group">
                                      <label className="label">رقم البطاقة *</label>
                                      <div className="relative">
                                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                                        <input
                                          type="text"
                                          value={formData.cardNumber}
                                          onChange={e => updateField('cardNumber', formatCardNumber(e.target.value))}
                                          className={cn('input pl-12 font-mono', errors.cardNumber && 'input-error')}
                                          placeholder="1234 5678 9012 3456"
                                          maxLength={19}
                                          autoComplete="cc-number"
                                        />
                                      </div>
                                      {errors.cardNumber && <p className="form-error">{errors.cardNumber}</p>}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                      <div className="form-group">
                                        <label className="label">تاريخ الانتهاء *</label>
                                        <input
                                          type="text"
                                          value={formData.cardExpiry}
                                          onChange={e => updateField('cardExpiry', formatExpiry(e.target.value))}
                                          className={cn('input', errors.cardExpiry && 'input-error')}
                                          placeholder="MM/YY"
                                          maxLength={5}
                                          autoComplete="cc-exp"
                                        />
                                        {errors.cardExpiry && <p className="form-error">{errors.cardExpiry}</p>}
                                      </div>

                                      <div className="form-group">
                                        <label className="label">CVV *</label>
                                        <div className="relative">
                                          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gallery-400" />
                                          <input
                                            type="text"
                                            value={formData.cardCvc}
                                            onChange={e => updateField('cardCvc', e.target.value.replace(/\D/g, ''))}
                                            className={cn('input pl-12', errors.cardCvc && 'input-error')}
                                            placeholder="123"
                                            maxLength={4}
                                            autoComplete="cc-csc"
                                          />
                                        </div>
                                        {errors.cardCvc && <p className="form-error">{errors.cardCvc}</p>}
                                      </div>

                                      <div className="form-group md:col-span-3">
                                        <label className="label">الاسم على البطاقة *</label>
                                        <input
                                          type="text"
                                          value={formData.cardName}
                                          onChange={e => updateField('cardName', e.target.value)}
                                          className={cn('input', errors.cardName && 'input-error')}
                                          placeholder="AHMED ALSAADI"
                                          autoComplete="cc-name"
                                        />
                                        {errors.cardName && <p className="form-error">{errors.cardName}</p>}
                                      </div>
                                    </div>

                                    <label className="flex items-center gap-3 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        checked={formData.saveCard}
                                        onChange={e => updateField('saveCard', e.target.checked)}
                                        className="checkbox"
                                      />
                                      <span className="text-sm text-gallery-700">حفظ البطاقة للعمليات المستقبلية</span>
                                    </label>
                                  </motion.div>
                                </AnimatePresence>
                              )}

                              {/* Bank Transfer Info */}
                              {formData.paymentMethod === 'bank_transfer' && (
                                <AnimatePresence>
                                  <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="pt-4 bg-gallery-50 dark:bg-gallery-800 rounded-xl p-6"
                                  >
                                    <div className="flex items-start gap-3">
                                      <AlertCircle className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                                      <div className="text-gallery-700 dark:text-gallery-300">
                                        <p className="font-medium mb-2">تفاصيل التحويل البنكي</p>
                                        <p className="text-sm mb-4">سيتم إرسال تفاصيل الحساب البنكي إلى بريدك الإلكتروني بعد Confirmation الطلب. يرجى إكمال التحويل خلال 48 ساعة لضمان حجز الأعمال.</p>
                                        <div className="text-xs space-y-1 font-mono">
                                          <p>البنك: مصرف الراجحي</p>
                                          <p>اسم الحساب: معرض الفن الغامر</p>
                                          <p>IBAN: SAxx xxxx xxxx xxxx xxxx xx</p>
                                        </div>
                                      </div>
                                    </motion.div>
                                  </AnimatePresence>
                                )}

                              {/* Terms */}
                              {currentStep === 'payment' && (
                                <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                                  <label className="flex items-start gap-3 cursor-pointer">
                                    <input
                                      type="checkbox"
                                      checked={formData.termsAccepted}
                                      onChange={e => updateField('termsAccepted', e.target.checked)}
                                      className="checkbox mt-1"
                                      required
                                    />
                                    <div className="text-sm text-gallery-700 dark:text-gallery-300">
                                      أوافق على <a href="/terms" className="text-accent-gold hover:underline" target="_blank">شروط الاستخدام</a> و
                                      <a href="/privacy" className="text-accent-gold hover:underline" target="_blank">سياسة الخصوصية</a>،
                                      وأقر بقراءة <a href="/returns" className="text-accent-gold hover:underline" target="_blank">سياسة الإرجاع</a>.
                                    </div>
                                  </label>
                                  {errors.termsAccepted && <p className="form-error mt-2">{errors.termsAccepted}</p>}
                                </div>
                              )}

                              {/* Secure Badge */}
                              <div className="flex items-center justify-center gap-4 text-sm text-gallery-500">
                                <span className="flex items-center gap-1"><Lock className="w-4 h-4" /> مدفوعات آمنة عبر Stripe</span>
                                <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> تشفير 256-bit</span>
                                <span className="flex items-center gap-1"><CheckCircle className="w-4 h-4 text-green-500" /> متوافق مع PCI DSS</span>
                              </div>
                            </div>
                          )}

                          {/* Navigation Buttons */}
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-gallery-200 dark:border-gallery-800 sticky bottom-0 bg-white/95 dark:bg-gallery-950/95 backdrop-blur-xl py-4 -mx-6 px-6">
                            <div className="w-full sm:w-auto">
                              {currentStep !== 'details' && (
                                <button
                                  type="button"
                                  onClick={prevStep}
                                  className="btn-outline gap-2 w-full sm:w-auto"
                                >
                                  <ChevronRight className="w-4 h-4 rotate-180" />
                                  السابق
                                </button>
                              )}
                            </div>
                            <div className="w-full sm:w-auto">
                              {currentStep === 'confirm' ? (
                                <button
                                  type="button"
                                  onClick={handleSubmit}
                                  disabled={processing}
                                  className="btn-accent btn-lg w-full gap-2"
                                >
                                  {processing ? (
                                    <>
                                      <Loader2 className="w-5 h-5 animate-spin" />
                                      جاري المعالجة...
                                    </>
                                  ) : (
                                    <>
                                      تأكيد الطلب والدفع
                                      <ArrowRight className="w-5 h-5" />
                                    </>
                                  )}
                                </button>
                              ) : (
                                <button
                                  type="submit"
                                  className="btn-accent btn-lg w-full gap-2"
                                >
                                  التالي
                                  <ArrowRight className="w-5 h-5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </motion.form>
                      </AnimatePresence>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                      <div className="sticky top-24 card p-6 space-y-6">
                        <h3 className="heading-4 text-gallery-900 dark:text-gallery-100">ملخص الطلب</h3>

                        <div className="space-y-3 max-h-60 overflow-y-auto">
                          {cart.map(item => (
                            <div key={item.id} className="flex gap-3">
                              <div className="w-16 h-16 flex-shrink-0 rounded-lg bg-gallery-100 dark:bg-gallery-800 overflow-hidden">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gallery-900 dark:text-gallery-100 truncate mb-1">{item.title}</p>
                                <p className="text-sm text-gallery-500 mb-2">{item.artist}</p>
                                <p className="text-sm text-gallery-400">الكمية: {item.quantity}</p>
                              </div>
                              <p className="font-medium text-gallery-900 dark:text-gallery-100">{formatPrice(item.price * item.quantity)}</p>
                            </div>
                          ))}
                        </div>

                        <div className="border-t border-gallery-200 dark:border-gallery-800 pt-4 space-y-3">
                          <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                            <span>المجموع الفرعي ({cart.reduce((s, i) => s + i.quantity, 0)} Elements)</span>
                            <span>{formatPrice(subtotal)}</span>
                          </div>
                          {discount > 0 && (
                            <div className="flex justify-between text-green-500">
                              <span>الخصم</span>
                              <span>-{formatPrice(discount)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                            <span>الشحن</span>
                            <span>{shipping === 0 ? 'مجاني' : formatPrice(shipping)}</span>
                          </div>
                          {insurance > 0 && (
                            <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                              <span>التأمين</span>
                              <span>{formatPrice(insurance)}</span>
                            </div>
                          )}
                          <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                            <span>ضريبة القيمة المضافة (15%)</span>
                            <span>{formatPrice(tax)}</span>
                          </div>
                          <div className="flex justify-between text-gallery-900 dark:text-gallery-100 text-lg font-bold pt-3 border-t border-gallery-200 dark:border-gallery-800">
                            <span>الإجمالي</span>
                            <span>{formatPrice(total)}</span>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                          <p className="text-sm text-gallery-500">
                            بالضغط على "Confirm order"، أنت توافق على شروط البيع وتفوضنا بشحن الأعمال الفنية إلى العنوان المحدد.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.form>
                </AnimatePresence>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 card p-6 space-y-6">
                  <h3 className="heading-4 text-gallery-900 dark:text-gallery-100">ملخص الطلب</h3>

                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {cart.map(item => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-16 h-16 flex-shrink-0 rounded-lg bg-gallery-100 dark:bg-gallery-800 overflow-hidden">
                          <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-gallery-900 dark:text-gallery-100 truncate mb-1">{item.title}</p>
                          <p className="text-sm text-gallery-500 mb-2">{item.artist}</p>
                          <p className="text-sm text-gallery-400">الكمية: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-gallery-900 dark:text-gallery-100">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gallery-200 dark:border-gallery-800 pt-4 space-y-3">
                    <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                      <span>المجموع الفرعي ({cart.reduce((s, i) => s + i.quantity, 0)} Elements)</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-green-500">
                        <span>الخصم</span>
                        <span>-{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                      <span>الشحن</span>
                      <span>{shipping === 0 ? 'مجاني' : formatPrice(shipping)}</span>
                    </div>
                    {insurance > 0 && (
                      <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                        <span>التأمين</span>
                        <span>{formatPrice(insurance)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-gallery-700 dark:text-gallery-300">
                      <span>ضريبة القيمة المضافة (15%)</span>
                      <span>{formatPrice(tax)}</span>
                    </div>
                    <div className="flex justify-between text-gallery-900 dark:text-gallery-100 text-lg font-bold pt-3 border-t border-gallery-200 dark:border-gallery-800">
                      <span>الإجمالي</span>
                      <span>{formatPrice(total)}</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gallery-200 dark:border-gallery-800">
                    <p className="text-sm text-gallery-500">
                      بالضغط على "Confirm order"، أنت توافق على شروط البيع وتفوضنا بشحن الأعمال الفنية إلى العنوان المحدد.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}