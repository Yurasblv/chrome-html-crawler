import Popup from "./components/popup.tsx";
import Footer from "./components/footer.tsx";
import Header from "./components/header.tsx";

import bgImg from './assets/bg.jpg'
import logoImg from './assets/logo.png'

const App: React.FC = () => {
    return (
        <div className="app" style={{ backgroundImage: `url(${bgImg})` }}>
            <Header logo={logoImg} />

            <Popup />

            <Footer />
        </div>
    );
};

export default App;
