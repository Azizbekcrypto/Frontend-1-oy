import React from 'react';
import { AppContextWrapper } from '../context/app-context/app-context';

export const Card = ({ username, id }) => {
  const { dispatch } = React.useContext(AppContextWrapper);

  const [isEditing, setIsEditing] = React.useState(false); // Edit rejimini boshqarish uchun state


  const [editValue, setEditValue] = React.useState(username); // Input qiymatini saqlash uchun state

  const deleteItem = () => {
    dispatch({ type: 'DELETE_USER', id });
  };

  // Update funksiyasi
  const updateItem = () => {
    if (editValue.trim() === '') {   // Agar input bo'sh bo'lsa, update qilmaymiz
      alert("Ism bo'sh bo'lishi mumkin emas!");
      return;
    }

    
    dispatch({     // Dispatchga UPDATE_USER action yuboramiz
      type: 'UPDATE_USER',
      id: id,
      value: { username: editValue }, // Yangi ma'lumotlar
    });

    
    setIsEditing(false); // Edit rejimidan chiqamiz
  };

  const cancelEdit = () => { 
    setEditValue(username); // Eski qiymatni qaytaramiz
    setIsEditing(false);   
  };

  return (
    <div className="border my-3 border-blue-400 p-5">
       {/* Agar isEditing true bolsa input korinadi aks xolda h2 korinadi  */}
      {isEditing ? (
        <input
          className="text-4xl bg-yellow-100 border-2 border-yellow-400 px-2"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)} // inputga yozganimizni value korinishida olib beradi 
          autoFocus 
        />
      ) : (
        <h2 className="text-4xl">{username}</h2>
      )}

      <div className="flex gap-2 mt-3">
        {/* Agar edit rejimida bo'lsa - Save va Cancel, aks holda - Edit va Delete */}
        {isEditing ? (
          <>
            <button
              onClick={updateItem}
              className="p-3 bg-green-400 text-white"
            >
              Saqlash
            </button>
            <button onClick={cancelEdit} className="p-3 bg-gray-400 text-white">
              Bekor qilish
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-3 bg-blue-400 text-white"
            >
              Tahrirlash
            </button>
            <button onClick={deleteItem} className="p-3 bg-red-400 text-white">
              O'chirish
            </button>
          </>
        )}
      </div>
    </div>
  );
};
