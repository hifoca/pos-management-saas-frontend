
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getPaymentStatus } from '@/service/paymentService';

const POLLING_INTERVAL = 3000;
const MAX_ATTEMPTS = 3;

const PaymentSuccessPage = () => {
    const [searchParams] = useSearchParams();
    const invoiceNumber = searchParams.get('invoice');

    const [paymentStatus, setPaymentStatus] = useState('LOADING');
    const [invoiceInfo, setInvoiceInfo] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!invoiceNumber) {
            setPaymentStatus('ERROR');
            setMessage('Không tìm thấy mã hóa đơn.');
            return;
        }

        let timer;
        let isActive = true;
        let attempts = 0;

        const checkPaymentStatus = async () => {
            if (!isActive) return;

            try {
                attempts++;

                const response = await getPaymentStatus(invoiceNumber);

                if (!isActive) return;

                // HTTP 200: Đã có kết quả thanh toán
                if (response.status === 200) {
                    if (response.data.data) {
                        // Thanh toán thành công
                        setPaymentStatus('COMPLETED');
                        setInvoiceInfo(response.data.data);
                        setMessage(response.data.message);
                    } else {
                        // Đơn hàng đã bị hủy
                        setPaymentStatus('CANCELLED');
                        setMessage(response.data.message);
                    }

                    return;
                }

                // HTTP 202: Đang xác nhận thanh toán
                if (response.status === 202) {
                    if (attempts >= MAX_ATTEMPTS) {
                        setPaymentStatus('TIMEOUT');
                        setMessage(
                            'Hệ thống vẫn đang xác nhận thanh toán. Vui lòng kiểm tra lại sau.'
                        );
                        return;
                    }

                    timer = setTimeout(
                        checkPaymentStatus,
                        POLLING_INTERVAL
                    );
                }

            } catch (error) {
                if (!isActive) return;

                setPaymentStatus('ERROR');
                setMessage(
                    error.response?.data?.message ||
                    'Không thể kiểm tra trạng thái thanh toán.'
                );
            }
        };

        checkPaymentStatus();

        return () => {
            isActive = false;
            clearTimeout(timer);
        };

    }, [invoiceNumber]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">

                {/* Đang tải / xác nhận */}
                {paymentStatus === 'LOADING' && (
                    <>
                        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-5" />

                        <h2 className="text-xl font-bold text-gray-800">
                            Đang kiểm tra thanh toán
                        </h2>

                        <p className="text-gray-500 mt-2">
                            Vui lòng chờ trong giây lát...
                        </p>
                    </>
                )}

                {/* Thanh toán thành công */}
                {paymentStatus === 'COMPLETED' && (
                    <>
                        <div className="text-6xl text-green-500 mb-4">
                            ✓
                        </div>

                        <h2 className="text-2xl font-bold text-green-600">
                            Thanh toán thành công!
                        </h2>

                        <p className="text-gray-500 mt-2">
                            {message}
                        </p>

                        <div className="bg-gray-50 rounded-xl p-4 mt-6 text-left">
                            <p className="text-sm text-gray-500">
                                Mã hóa đơn
                            </p>

                            <p className="font-semibold text-gray-800">
                                {invoiceNumber}
                            </p>
                        </div>

                        {/* Hiển thị thêm invoiceInfo tại đây */}
                    </>
                )}

                {/* Đơn hàng bị hủy */}
                {paymentStatus === 'CANCELLED' && (
                    <>
                        <div className="text-6xl text-red-500 mb-4">
                            ✕
                        </div>

                        <h2 className="text-2xl font-bold text-red-600">
                            Thanh toán không thành công
                        </h2>

                        <p className="text-gray-500 mt-3">
                            {message}
                        </p>

                        <p className="text-sm text-gray-400 mt-4">
                            Mã hóa đơn: {invoiceNumber}
                        </p>
                    </>
                )}

                {/* Quá thời gian polling */}
                {paymentStatus === 'TIMEOUT' && (
                    <>
                        <div className="text-6xl text-orange-500 mb-4">
                            !
                        </div>

                        <h2 className="text-xl font-bold text-orange-600">
                            Chưa có kết quả thanh toán
                        </h2>

                        <p className="text-gray-500 mt-3">
                            {message}
                        </p>
                    </>
                )}

                {/* Lỗi */}
                {paymentStatus === 'ERROR' && (
                    <>
                        <div className="text-6xl text-red-500 mb-4">
                            !
                        </div>

                        <h2 className="text-xl font-bold text-red-600">
                            Có lỗi xảy ra
                        </h2>

                        <p className="text-gray-500 mt-3">
                            {message}
                        </p>
                    </>
                )}

            </div>
        </div>
    );
};

export default PaymentSuccessPage;
