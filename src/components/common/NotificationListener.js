import { useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { io } from 'socket.io-client';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const NotificationListener = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;
    const socket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000');

    if (user.role === 'donor') socket.emit('join-donor-room', user.id);
    else if (user.role === 'hospital') socket.emit('join-hospital-room', user.id);

    socket.on('newNotification', (notification) => {
      toast.custom((t) => (
        <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} bg-white shadow-lg rounded-lg p-4`}>
          <div className="flex items-start">
            <div className="text-2xl mr-3">🩸</div>
            <div>
              <p className="font-medium">{notification.title}</p>
              <p className="text-sm text-gray-500">{notification.body}</p>
              <div className="mt-2 flex gap-2">
                <button onClick={() => { toast.dismiss(t.id); handleAccept(notification.data.requestId); }} className="bg-green-600 text-white px-3 py-1 rounded text-sm">Accept</button>
                <button onClick={() => toast.dismiss(t.id)} className="bg-gray-200 px-3 py-1 rounded text-sm">Later</button>
              </div>
            </div>
          </div>
        </div>
      ), { duration: 10000 });
    });

    socket.on('donorResponse', (data) => {
      if (data.response === 'accepted') toast.success(`${data.donorName} accepted the request!`);
      else toast(`${data.donorName} declined`);
    });

    socket.on('incoming-call', (callData) => {
      toast.custom((t) => (
        <div className="bg-white shadow-lg rounded-lg p-4 border-l-4 border-green-500">
          <p className="font-medium">📞 Incoming AI Call</p>
          <p className="text-sm">{callData.message}</p>
          <div className="mt-2 flex gap-2">
            <button onClick={() => { toast.dismiss(t.id); navigate('/donor'); }} className="bg-green-600 text-white px-3 py-1 rounded text-sm">Answer</button>
            <button onClick={() => toast.dismiss(t.id)} className="bg-gray-200 px-3 py-1 rounded text-sm">Ignore</button>
          </div>
        </div>
      ), { duration: 15000 });
    });

    return () => socket.disconnect();
  }, [user]);

  const handleAccept = async (requestId) => {
    try {
      await axios.post(`http://localhost:5000/api/donors/accept-request/${requestId}`);
      toast.success('Request accepted! You will receive a call shortly.');
      navigate('/donor');
    } catch (error) {
      toast.error('Failed to accept request');
    }
  };

  return null;
};

export default NotificationListener;
