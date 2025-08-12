import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'https://6895afcc039a1a2b288fef22.mockapi.io/card';

function App() {
  const [data, setData] = useState([]);
  const [cardName, setCardName] = useState('');
  const [price, setPrice] = useState('');
  const [editId, setEditId] = useState(null);

  const getData = () => {
    axios.get(API).then(res => setData(res.data));
  };

  useEffect(() => {
    getData();
  }, []);

  const handleCreate = () => {
    if (!cardName || !price) {
      alert("Maydonlarni to‘ldiring!");
      return;
    }

    axios.post(API, {
      card_name: cardName,
      price,
      image: 'https://via.placeholder.com/100'
    }).then(() => {
      setCardName('');
      setPrice('');
      getData();
    });
  };

  const handleEdit = (item) => {
    setCardName(item.card_name);
    setPrice(item.price);
    setEditId(item.id);
  };

  const handleUpdate = () => {
    axios.put(`${API}/${editId}`, {
      card_name: cardName,
      price,
      image: 'https://via.placeholder.com/100'
    }).then(() => {
      setEditId(null);
      setCardName('');
      setPrice('');
      getData();
    });
  };

  const handleDelete = (id) => {
    axios.delete(`${API}/${id}`).then(() => {
      getData();
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
      <h1 className="text-3xl font-bold text-center mb-6"> Mahsulotlar</h1>

      {/* Form */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Mahsulot nomi"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          className="border px-3 py-2 rounded w-full"
          required
        />
        <input
          type="number"
          placeholder="Narxi"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border px-3 py-2 rounded w-full"
          required
        />
        {editId ? (
          <button
            onClick={handleUpdate}
            className="bg-blue-600 text-white px-4 py-2 rounded w-full sm:w-auto"
          >
            Yangilash
          </button>
        ) : (
          <button
            onClick={handleCreate}
            className="bg-green-600 text-white px-4 py-2 rounded w-full sm:w-auto"
          >
            Qo‘shish
          </button>
        )}
      </div>

  
      <div className="space-y-4">
        {data.map(item => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row justify-between items-center border p-4 rounded shadow-sm gap-4"
          >
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              <img
                src={item.image}
                alt={item.card_name}
                className="w-20 h-20 object-cover rounded"
              />
              <div>
                <h2 className="font-semibold text-lg">{item.card_name}</h2>
                <p className="text-gray-600">{item.price} so'm</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(item)}
                className="bg-yellow-400 px-4 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
