import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
    getFirestore,
    orderBy,
    query,
    collection,
    addDoc,
    limit,
    getDocs,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {

    apiKey: "AIzaSyCTjGmQ53rcWVQDa1IthFwWnzR8OEFEqaw",
    authDomain: "rtleaderboard.firebaseapp.com",
    databaseURL: "https://rtleaderboard-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "rtleaderboard",
    storageBucket: "rtleaderboard.firebasestorage.app",
    messagingSenderId: "724391506878",
    appId: "1:724391506878:web:4519f6c0878ba88b54bfef",
    measurementId: "G-83Y91YP7BK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log("Firebase initialised successfully!");
export async function saveScore(name, score) {

    try {

        await addDoc(collection(db, "scores"), {
            name: name,
            score: score,
            createdAt: serverTimestamp()
        });

        console.log("Score saved!");

    } catch (error) {

        console.error("Error:", error);

    }
}


export async function getscores() {
    const q = query(
        collection(db, "scores"),
        orderBy("score", "desc"),
        
        
    );
    const snapshot = await getDocs(q);

    const scores = snapshot.docs.map(doc => doc.data().score)
    const names = snapshot.docs.map(doc => doc.data().name)

    return {scores,names};

    


}







