import React, { useState } from 'react';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

type Step = 'date' | 'time' | 'people' | 'confirmation';

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
    const [step, setStep] = useState<Step>('date');
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [selectedPeople, setSelectedPeople] = useState<number | null>(null);

    if (!isOpen) return null;

    // Mock Calendar Data
    const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
    const weekDays = ['D.', 'S.', 'T.', 'Q.', 'Q.', 'S.', 'S.']; // Sun, Mon, Tue, Wed, Thu, Fri, Sat (Portuguese)

    // Starting day of the week for Jan 2026 (Thursday = 4)
    // But let's just mock it to look like the screenshot (starts with 29, 30, 31 faded)
    // Screenshot row 1: 29 30 31 1 2 3 4. 1st is Thursday? No, in screenshot 1st is Q (Quinta/Thursday).
    // Yes, Jan 1 2026 is a Thursday.
    const emptyDays = [29, 30, 31]; // Previous month

    const timeSlots = [
        "17:00", "17:15", "17:30", "17:45",
        "18:00", "18:15", "18:30", "18:45",
        "19:00", "19:15", "19:30", "19:45",
        "20:00", "20:15", "20:30", "20:45",
        "21:00"
    ];

    const peopleOptions = Array.from({ length: 12 }, (_, i) => i + 1);

    const handleDateClick = (day: number) => {
        setSelectedDate(day);
        setStep('time');
    };

    const handleTimeClick = (time: string) => {
        setSelectedTime(time);
        setStep('people');
    };

    const handlePeopleClick = (num: number) => {
        setSelectedPeople(num);
        // Here you would typically submit the booking
        alert(`Booking Confirmed!\nDate: Jan ${selectedDate}, 2026\nTime: ${selectedTime}\nPeople: ${num}`);
        onClose();
        // Reset for next time
        setStep('date');
        setSelectedDate(null);
        setSelectedTime(null);
        setSelectedPeople(null);
    };



    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-opacity">
            <div
                className="bg-white rounded-[2rem] shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] animate-fadeIn"
                style={{ fontFamily: 'Outfit, sans-serif' }}
            >
                {/* Header Navigation */}
                <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    {/* Custom Breadcrumb-like Nav based on screenshot */}
                    <div className="flex bg-gray-200/50 p-1 rounded-full w-full max-w-xs justify-between relative overflow-hidden">
                        {/* This is a simplified nav bar to emulate the look */}
                        <div
                            className={`
                    flex-1 flex items-center justify-center gap-2 py-1.5 rounded-full text-xs font-semibold z-10 cursor-pointer transition-all
                    ${step === 'date' ? 'bg-booking-teal text-white shadow-sm' : 'text-gray-500'}
                  `}
                            onClick={() => setStep('date')}
                        >
                            {selectedDate ? `${selectedDate}/01` : 'Data'}
                            {step === 'date' && (
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            )}
                        </div>

                        <div className="text-gray-300 flex items-center">›</div>

                        <div
                            className={`
                    flex-1 flex items-center justify-center gap-2 py-1.5 rounded-full text-xs font-semibold z-10 cursor-pointer transition-all
                    ${step === 'time' ? 'bg-booking-teal text-white shadow-sm' : 'text-gray-500'}
                  `}
                            onClick={() => selectedDate && setStep('time')}
                        >
                            {selectedTime ? selectedTime : 'Hora'}
                            {step === 'time' && (
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            )}
                        </div>

                        <div className="text-gray-300 flex items-center">›</div>

                        <div
                            className={`
                    flex-1 flex items-center justify-center gap-2 py-1.5 rounded-full text-xs font-semibold z-10 cursor-pointer transition-all
                    ${step === 'people' ? 'bg-booking-teal text-white shadow-sm' : 'text-gray-500'}
                  `}
                            onClick={() => selectedTime && setStep('people')}
                        >
                            {selectedPeople ? `${selectedPeople}` : 'Pess...'}
                            {step === 'people' && (
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            )}
                        </div>
                    </div>

                    <button onClick={onClose} className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 text-gray-500 transition-colors ml-3">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Content Area */}
                <div className="p-6 overflow-y-auto flex-1 bg-white">
                    {/* Calendar Step */}
                    {step === 'date' && (
                        <div className="animate-fadeIn">
                            <div className="flex items-center justify-between mb-6">
                                <button className="p-1 text-gray-300 hover:text-gray-500"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                                <h3 className="text-xl font-bold text-gray-900">Janeiro De 2026</h3>
                                <button className="p-1 text-gray-900 hover:text-gray-700"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
                            </div>

                            <div className="grid grid-cols-7 mb-2 text-center">
                                {weekDays.map((day, i) => (
                                    <div key={i} className="text-xs font-medium text-gray-500 py-1">{day}</div>
                                ))}
                            </div>

                            <div className="grid grid-cols-7 gap-2">
                                {/* Empty days from prev month */}
                                {emptyDays.map(d => (
                                    <div key={`prev-${d}`} className="aspect-square flex items-center justify-center text-gray-300 text-sm line-through decoration-transparent">
                                        {d}
                                    </div>
                                ))}

                                {/* Current Month */}
                                {daysInMonth.map(day => (
                                    <button
                                        key={day}
                                        onClick={() => handleDateClick(day)}
                                        className={`
                      aspect-square flex items-center justify-center rounded-2xl text-sm font-medium transition-all
                      ${selectedDate === day
                                                ? 'bg-booking-teal text-white shadow-lg shadow-booking-teal/30 scale-105'
                                                : 'bg-white border border-gray-100 text-gray-700 hover:border-booking-teal hover:text-booking-teal'}
                    `}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Time Step */}
                    {step === 'time' && (
                        <div className="animate-fadeIn">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Jantar/Dinner</h3>
                            <div className="grid grid-cols-4 gap-3">
                                {timeSlots.map(time => (
                                    <button
                                        key={time}
                                        onClick={() => handleTimeClick(time)}
                                        className={`
                      py-3 rounded-2xl text-sm font-medium transition-all border
                      ${selectedTime === time
                                                ? 'bg-booking-teal text-white border-booking-teal shadow-lg shadow-booking-teal/30'
                                                : 'bg-white border-gray-100 text-gray-700 hover:border-booking-teal hover:text-booking-teal'}
                    `}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* People Step */}
                    {step === 'people' && (
                        <div className="animate-fadeIn">
                            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Número de pessoas</h3>
                            <div className="grid grid-cols-4 gap-3 mb-6">
                                {peopleOptions.map(num => (
                                    <button
                                        key={num}
                                        onClick={() => handlePeopleClick(num)}
                                        className={`
                        aspect-square flex items-center justify-center rounded-2xl text-lg font-medium transition-all border
                        ${selectedPeople === num
                                                ? 'bg-booking-teal text-white border-booking-teal shadow-lg shadow-booking-teal/30'
                                                : 'bg-white border-gray-100 text-gray-700 hover:border-booking-teal hover:text-booking-teal'}
                      `}
                                    >
                                        {num}
                                    </button>
                                ))}
                            </div>

                            <button className="w-full text-center text-sm font-semibold underline text-gray-900 hover:text-booking-teal flex items-center justify-center gap-1">
                                Opções de mais pessoas
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                            </button>
                        </div>
                    )}
                </div>

                {/* Footer info text */}
                <div className="p-4 text-center border-t border-gray-50">
                    <p className="text-[10px] text-gray-400 leading-relaxed max-w-xs mx-auto">
                        As ofertas baseiam-se na hora, na data e no número de clientes e podem variar à medida que continua o processo de reserva.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;
