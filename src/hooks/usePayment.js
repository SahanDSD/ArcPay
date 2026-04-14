import { useState, useCallback } from 'react';
import { sendPayment, PAYMENT_STATUS, PAYMENT_ERRORS } from '../utils/arcPayment';
import { savePayment, updatePaymentStatus } from '../utils/storage';

export function usePayment() {
  const [status, setStatus] = useState(PAYMENT_STATUS.IDLE);
  const [error, setError] = useState(null);
  const [transaction, setTransaction] = useState(null);

  const pay = useCallback(async ({ from, to, amount, shopName }) => {
    setStatus(PAYMENT_STATUS.PENDING);
    setError(null);
    setTransaction(null);

    try {
      let paymentId = null;

      const pendingPayment = savePayment({
        shopName,
        shopAddress: to,
        amount,
        status: PAYMENT_STATUS.PENDING,
        txHash: 'pending',
      });
      paymentId = pendingPayment.id;

      const result = await sendPayment({
        from,
        to,
        amount,
        token: 'USDC',
      });

      updatePaymentStatus(paymentId, PAYMENT_STATUS.SUCCESS, result.hash);

      setTransaction({
        id: paymentId,
        hash: result.hash,
        amount,
        shopName,
        explorerUrl: result.explorerUrl,
      });
      setStatus(PAYMENT_STATUS.SUCCESS);

      return result;
    } catch (err) {
      const errorMessage = err.message || PAYMENT_ERRORS.NETWORK_ERROR;
      setError(errorMessage);
      setStatus(PAYMENT_STATUS.FAILED);

      if (paymentId) {
        updatePaymentStatus(paymentId, PAYMENT_STATUS.FAILED);
      }

      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus(PAYMENT_STATUS.IDLE);
    setError(null);
    setTransaction(null);
  }, []);

  return {
    status,
    error,
    transaction,
    pay,
    reset,
    PAYMENT_STATUS,
  };
}
