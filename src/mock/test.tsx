// import { useState, useEffect } from 'react';

// function KorisnikInfo({ korisnikId }) {
//   const [korisnik, setKorisnik] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // Pokreće se kad se promijeni korisnikId
//   useEffect(() => {
//     setLoading(true);

//     fetch(`/api/korisnici/${korisnikId}`)
//       .then(res => res.json())
//       .then(data => {
//         setKorisnik(data);
//         setLoading(false);
//       });

//     // Cleanup funkcija (poziva se pri unmount)
//     return () => {
//       console.log('Komponenta uklonjena');
//     };
//   }, [korisnikId]); // dependency array

//   // Prazan []: pokreće se samo jednom (mount)
//   useEffect(() => {
//     document.title = 'Moja React App';
//   }, []);

//   if (loading) return <p>Učitavanje...</p>;
//   return <p>{korisnik?.ime}</p>;
// }