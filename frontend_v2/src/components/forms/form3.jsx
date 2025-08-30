import React, { useState, useEffect } from 'react'
import { 
    MapPin, 
    User, 
    Mail, 
    Phone, 
    Package, 
    Calendar, 
    Clock, 
    CreditCard, 
    Shield,
    Truck,
    CheckCircle,
    ArrowRight,
    Calculator,
    Target
} from 'lucide-react'

const Form3 = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [name, setName] = useState('')

    useEffect(() => {
        fetch('/api/v1/userProfile')
            .then(res => res.json())
            .then(data => setName(data.user.name))
            .catch(err => console.error(err))
    }, []);

    const [pickupAddress, setPickupAddress] = useState('')
    const [pickupPincode, setPickupPincode] = useState('')
    const [email, setEmail] = useState('')
    const [mobile, setMobile] = useState('')
    const [dname, setDname] = useState('')
    const [dropAddress, setDropAddress] = useState('')
    const [dropPincode, setDropPincode] = useState('')
    const [demail, setDEmail] = useState('')
    const [dmobile, setDMobile] = useState('')
    const [deliveryType, setDeliveryType] = useState('')
    const [weight, setWeight] = useState('')
    const [date, setDate] = useState('')
    const [time, setTime] = useState('')
    const [payment, setPayment] = useState('')
    const [shipping, setShipping] = useState(0)
    const [insurance, setInsurance] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('/api/v1/createDelivery', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                deliveryMode: deliveryType,
                packageWeight: weight,
                pickupLocation: pickupAddress + " Pincode: " + pickupPincode,
                dropLocation: dropAddress + " Pincode: " + dropPincode,
                totalPrice: total,
                deliveryPrice: shipping,
                gst: gst,
                insurance: insurance,
                paymentMode: payment,
                pickupMob: mobile,
                dateTime: date + " " + time,
                receiverName: dname,
                receiverMob: dmobile
            })
        })
            .then(() => {
                setDEmail("");
                setDMobile("");
                setDate("");
                setDeliveryType("")
                setDname("")
                setDropAddress("")
                setDropPincode("")
                setEmail("")
                setMobile("")
                setPickupAddress("")
                setPickupPincode("")
                setTime("")
                setWeight("")
                setInsurance("")
            }).then(res => res.json())
            .then((data) => console.log(data))
            .catch(err => console.error(err))
    }

    const shippingCost = () => {
        if (deliveryType === 'Within City') {            
            if (weight === 'Upto 1Kg') {
                setShipping(70);
            } else if (weight === 'Upto 5Kg') {
                setShipping(130);
            } else if (weight === 'Upto 10kg') {
                setShipping(210);
            } else if (weight === 'Upto 15Kg') {
                setShipping(280);
            } else if (weight === 'Upto 20Kg') {
                setShipping(380);
            } else {
                setShipping(500);
            }
        }
        else if (deliveryType === 'Intercity') {            
            if (weight === 'Upto 1Kg') {
                setShipping(100);
            } else if (weight === 'Upto 5Kg') {
                setShipping(180);
            } else if (weight === 'Upto 10kg') {
                setShipping(270);
            } else if (weight === 'Upto 15Kg') {
                setShipping(350);
            } else if (weight === 'Upto 20Kg') {
                setShipping(500);
            } else {
                setShipping(700);
            }
        }
    }

    useEffect(()=>{
        shippingCost();        
    },[weight, deliveryType])
    
    let gst = (shipping * 0.18); 
    let total = shipping + gst + 15;

    const steps = [
        { id: 1, title: "Pickup Details", icon: MapPin },
        { id: 2, title: "Delivery Details", icon: Target },
        { id: 3, title: "Package & Schedule", icon: Package },
        { id: 4, title: "Payment", icon: CreditCard }
    ];

    const nextStep = () => {
        if (currentStep < 4) setCurrentStep(currentStep + 1);
    };

    const prevStep = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const StepIndicator = ({ step, isActive, isCompleted }) => {
        const IconComponent = step.icon;
        return (
            <div className="flex items-center">
                <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                    isCompleted 
                        ? 'bg-emerald-500 border-emerald-500 text-white' 
                        : isActive 
                            ? 'bg-blue-500 border-blue-500 text-white' 
                            : 'bg-gray-100 border-gray-300 text-gray-400'
                }`}>
                    {isCompleted ? <CheckCircle className="w-6 h-6" /> : <IconComponent className="w-6 h-6" />}
                </div>
                <div className="ml-4 hidden md:block">
                    <p className={`text-sm font-medium ${isActive || isCompleted ? 'text-gray-900' : 'text-gray-500'}`}>
                        Step {step.id}
                    </p>
                    <p className={`text-xs ${isActive || isCompleted ? 'text-gray-700' : 'text-gray-400'}`}>
                        {step.title}
                    </p>
                </div>
            </div>
        );
    };

    const InputField = ({ label, icon: Icon, ...props }) => (
        <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Icon className="w-4 h-4 text-blue-500" />
                <span>{label}</span>
            </label>
            <input
                {...props}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-gray-100"
            />
        </div>
    );

    const SelectField = ({ label, icon: Icon, children, ...props }) => (
        <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700">
                <Icon className="w-4 h-4 text-blue-500" />
                <span>{label}</span>
            </label>
            <select
                {...props}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:bg-gray-100 appearance-none cursor-pointer"
            >
                {children}
            </select>
        </div>
    );

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="space-y-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Pickup Information</h2>
                            <p className="text-gray-600">Where should we collect your package?</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <InputField
                                    label="Full Name"
                                    icon={User}
                                    type="text"
                                    value={name}
                                    readOnly
                                    className="bg-gray-100 cursor-not-allowed"
                                />
                            </div>
                            
                            <div className="md:col-span-2">
                                <InputField
                                    label="Pickup Address"
                                    icon={MapPin}
                                    type="text"
                                    value={pickupAddress}
                                    onChange={(e) => setPickupAddress(e.target.value)}
                                    placeholder="Enter full pickup address"
                                    required
                                />
                            </div>
                            
                            <InputField
                                label="Pincode"
                                icon={MapPin}
                                type="text"
                                value={pickupPincode}
                                onChange={(e) => setPickupPincode(e.target.value)}
                                placeholder="741201"
                                required
                            />
                            
                            <InputField
                                label="Mobile Number"
                                icon={Phone}
                                type="tel"
                                value={mobile}
                                onChange={(e) => setMobile(e.target.value)}
                                placeholder="+91 98765 43210"
                                required
                            />
                            
                            <div className="md:col-span-2">
                                <InputField
                                    label="Email Address"
                                    icon={Mail}
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                    </div>
                );
            
            case 2:
                return (
                    <div className="space-y-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Delivery Information</h2>
                            <p className="text-gray-600">Where should we deliver your package?</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <InputField
                                    label="Recipient Name"
                                    icon={User}
                                    type="text"
                                    value={dname}
                                    onChange={(e) => setDname(e.target.value)}
                                    placeholder="Enter recipient's full name"
                                    required
                                />
                            </div>
                            
                            <div className="md:col-span-2">
                                <InputField
                                    label="Delivery Address"
                                    icon={MapPin}
                                    type="text"
                                    value={dropAddress}
                                    onChange={(e) => setDropAddress(e.target.value)}
                                    placeholder="Enter full delivery address"
                                    required
                                />
                            </div>
                            
                            <InputField
                                label="Pincode"
                                icon={MapPin}
                                type="text"
                                value={dropPincode}
                                onChange={(e) => setDropPincode(e.target.value)}
                                placeholder="741201"
                                required
                            />
                            
                            <InputField
                                label="Mobile Number"
                                icon={Phone}
                                type="tel"
                                value={dmobile}
                                onChange={(e) => setDMobile(e.target.value)}
                                placeholder="+91 98765 43210"
                                required
                            />
                            
                            <div className="md:col-span-2">
                                <InputField
                                    label="Email Address"
                                    icon={Mail}
                                    type="email"
                                    value={demail}
                                    onChange={(e) => setDEmail(e.target.value)}
                                    placeholder="recipient@example.com"
                                />
                            </div>
                        </div>
                    </div>
                );
            
            case 3:
                return (
                    <div className="space-y-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Package & Schedule</h2>
                            <p className="text-gray-600">Tell us about your package and when to pick it up</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <SelectField
                                label="Delivery Type"
                                icon={Truck}
                                value={deliveryType}
                                onChange={(e) => setDeliveryType(e.target.value)}
                                required
                            >
                                <option value="">Select delivery type</option>
                                <option value="Within City">Within City</option>
                                <option value="Intercity">Intercity</option>
                            </SelectField>
                            
                            <SelectField
                                label="Package Weight"
                                icon={Package}
                                value={weight}
                                onChange={(e) => setWeight(e.target.value)}
                                required
                            >
                                <option value="">Select weight</option>
                                <option value="Upto 1Kg">Up to 1kg</option>
                                <option value="Upto 5Kg">Up to 5kg</option>
                                <option value="Upto 10kg">Up to 10kg</option>
                                <option value="Upto 15Kg">Up to 15kg</option>
                                <option value="Upto 20Kg">Up to 20kg</option>
                                <option value="More than 20Kg">More than 20kg</option>
                            </SelectField>
                            
                            <InputField
                                label="Pickup Date"
                                icon={Calendar}
                                type="date"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                            
                            <InputField
                                label="Pickup Time"
                                icon={Clock}
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                required
                            />
                        </div>

                        {shipping > 0 && (
                            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200">
                                <div className="flex items-center space-x-2 mb-4">
                                    <Calculator className="w-5 h-5 text-blue-600" />
                                    <h3 className="text-lg font-semibold text-gray-900">Cost Breakdown</h3>
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Shipping Cost</span>
                                        <span className="font-medium">₹{shipping}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">GST (18%)</span>
                                        <span className="font-medium">₹{(gst).toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-gray-600">Insurance</span>
                                        <span className="font-medium">₹15.00</span>
                                    </div>
                                    <div className="border-t border-blue-200 pt-3">
                                        <div className="flex justify-between items-center">
                                            <span className="text-lg font-bold text-gray-900">Total Amount</span>
                                            <span className="text-2xl font-bold text-blue-600">₹{total.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            
            case 4:
                return (
                    <div className="space-y-6">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Method</h2>
                            <p className="text-gray-600">Choose your preferred payment option</p>
                        </div>
                        
                        <div className="space-y-4">
                            {[
                                { value: 'UPI', label: 'UPI Payment', desc: 'Pay using UPI apps', icon: '📱' },
                                { value: 'Debit/Credit Card', label: 'Debit/Credit Card', desc: 'Secure card payment', icon: '💳' },
                                { value: 'COD', label: 'Cash on Delivery', desc: 'Pay when package is delivered', icon: '💵' },
                                { value: 'COP', label: 'Cash on Pickup', desc: 'Pay during pickup', icon: '💰' }
                            ].map((option) => (
                                <div key={option.value} className="relative">
                                    <input
                                        type="radio"
                                        id={option.value}
                                        name="payment"
                                        value={option.value}
                                        checked={payment === option.value}
                                        onChange={(e) => setPayment(e.target.value)}
                                        className="sr-only"
                                    />
                                    <label
                                        htmlFor={option.value}
                                        className={`flex items-center justify-between w-full p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                                            payment === option.value
                                                ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-200'
                                                : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                                        }`}
                                    >
                                        <div className="flex items-center space-x-4">
                                            <span className="text-2xl">{option.icon}</span>
                                            <div>
                                                <p className="font-semibold text-gray-900">{option.label}</p>
                                                <p className="text-sm text-gray-600">{option.desc}</p>
                                            </div>
                                        </div>
                                        <div className={`w-5 h-5 rounded-full border-2 ${
                                            payment === option.value
                                                ? 'border-blue-500 bg-blue-500'
                                                : 'border-gray-300'
                                        }`}>
                                            {payment === option.value && (
                                                <div className="w-full h-full rounded-full bg-blue-500 flex items-center justify-center">
                                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                                </div>
                                            )}
                                        </div>
                                    </label>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border border-emerald-200">
                            <div className="flex items-center space-x-2 mb-4">
                                <Shield className="w-5 h-5 text-emerald-600" />
                                <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-600">Delivery Type</p>
                                    <p className="font-medium">{deliveryType || 'Not selected'}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Package Weight</p>
                                    <p className="font-medium">{weight || 'Not selected'}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Pickup Date</p>
                                    <p className="font-medium">{date || 'Not selected'}</p>
                                </div>
                                <div>
                                    <p className="text-gray-600">Pickup Time</p>
                                    <p className="font-medium">{time || 'Not selected'}</p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-emerald-200">
                                <div className="flex justify-between items-center">
                                    <span className="text-lg font-bold text-gray-900">Total Amount</span>
                                    <span className="text-2xl font-bold text-emerald-600">₹{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
            {/* Header */}
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-500 rounded-lg">
                            <Package className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">RJ Courier</h1>
                        <span className="text-sm text-gray-500">• Create New Order</span>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 py-8">
                {/* Progress Steps */}
                <div className="mb-12">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <StepIndicator
                                    step={step}
                                    isActive={currentStep === step.id}
                                    isCompleted={currentStep > step.id}
                                />
                                {index < steps.length - 1 && (
                                    <div className={`flex-1 h-1 mx-4 rounded-full ${
                                        currentStep > step.id ? 'bg-emerald-500' : 'bg-gray-200'
                                    }`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Form Content */}
                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
                    {renderStepContent()}
                    
                    {/* Navigation Buttons */}
                    <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
                        <button
                            type="button"
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            className="px-6 py-3 border border-gray-300 rounded-xl text-gray-700 font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            Previous
                        </button>
                        
                        {currentStep < 4 ? (
                            <button
                                type="button"
                                onClick={nextStep}
                                className="px-8 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl transition-all duration-300 flex items-center space-x-2 transform hover:scale-105"
                            >
                                <span>Next Step</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>
                        ) : (
                            <button
                                type="submit"
                                onClick={handleSubmit}
                                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold rounded-xl transition-all duration-300 flex items-center space-x-2 transform hover:scale-105 shadow-lg"
                            >
                                <span>Complete Order</span>
                                <CheckCircle className="w-5 h-5" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="bg-white border-t mt-16">
                <div className="max-w-7xl mx-auto px-4 py-6">
                    <div className="flex items-center justify-center space-x-8 text-gray-500 text-sm">
                        <div className="flex items-center space-x-2">
                            <Shield className="w-4 h-4" />
                            <span>Secure & Encrypted</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Truck className="w-4 h-4" />
                            <span>Real-time Tracking</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4" />
                            <span>100% Reliable</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Form3