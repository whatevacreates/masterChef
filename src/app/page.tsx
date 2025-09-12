import NavigationBar from "../domains/NavBar/NavigationBar";
import Header from "../domains/Header/Header";
import About from "../domains/About/About";

export default function Page() {
  return (
    <div>
      {/* <NavigationBar /> */}
      <main>
        <Header />
        <About />
        {/* other sections... */}
      </main>
    </div>
  );
}
