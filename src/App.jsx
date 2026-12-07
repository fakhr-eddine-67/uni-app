import "./App.css";
import StudentCard from "./components/StudentCard.jsx";
import Header from "./components/header.jsx";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";

import student1 from "./assets/student.jpg";
import student2 from "./assets/student2.jpg";
import student3 from "./assets/student3.jpg";

const etudiants = [
  
  {
    prenom: "Haj Ali ",
    nom: "Fakhr Eddine",
    email: "hadjalifakhri@gmail.com",
    telephone: "+216 67 676 767",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 1",
    ville: "Sousse",
    image: student1,
  },
  {
    prenom: "Joe",
    nom: "Goldberg",
    email: "goldjoe67@gmail.com",
    telephone: "+216 91 191 191",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    ville: "Mahdia",
    image: student2,
  },
  {
    prenom: "Ines",
    nom: "Trabelsi",
    email: "ines.trabelsi@gmail.com",
    telephone: "+216 55 678 901",
    filiere: "Génie Logiciel et Systèmes d'Information",
    anneeEtude: "2ème année",
    groupe: "GLSI 2",
    image: student3,
  },
];

function App() {
  return (
    <>
      <Header />
      <Navbar />

      <div className="container">
        {etudiants.map((etudiant) => (
          <StudentCard
            key={etudiant.email}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            email={etudiant.email}
            telephone={etudiant.telephone}
            filiere={etudiant.filiere}
            anneeEtude={etudiant.anneeEtude}
            groupe={etudiant.groupe}
            ville={etudiant.ville}
            image={etudiant.image}
          />
        ))}
      </div>

      <Footer />
    </>
  );
}

export default App;