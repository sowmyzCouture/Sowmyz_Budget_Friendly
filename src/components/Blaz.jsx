import React from 'react'
import { useEffect, useState } from 'react'
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from '../firebase';
import "../sass/blazer.scss"


export const Blaz = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

// useEffect(() => {  Incase need all data get from here
//   const q = query(
//     collection(db, "accessories"), // ✅ fixed
//     where("category", "==", "fish") // ✅ match DB
//   );

//   const unsubscribe = onSnapshot(q, (snapshot) => {
//     const data = snapshot.docs.map(doc => ({
//       id: doc.id,
//       ...doc.data()
//     }));

//     console.log(data);
//     setProducts(data);
//     setLoading(false);
//   });

//   return () => unsubscribe();
// }, []);

useEffect(() => {
  const q = query(
    collection(db, "accessories"),
    where("category", "==", "budgetFriendly") // ✅ only blazer
  );

  const unsubscribe = onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    setProducts(data);
    setLoading(false);
  });

  return () => unsubscribe();
}, []);

  if (loading) return <p>Loading...</p>;
  if (products.length === 0) return <p>No Blazer products found</p>;

  return (
    <>
      {products.map((item) => (
        <div key={item?.id} className='image' >
          <img src={item?.image} width="150" />
          {/* <h3>{item?.name}</h3>
          <p>₹{item?.price}</p> */}
        </div>
      ))}
    </>
  );
};