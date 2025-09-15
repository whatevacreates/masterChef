
import Header from "../domains/header/Header";
import About from "../domains/about/About";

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
