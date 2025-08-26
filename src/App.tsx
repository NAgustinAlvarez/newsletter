import { useState } from "react";
import "./index.css";

function App() {
  const [email, setEmail] = useState("");
  const [dialogIsOpen, setDialogIsOpen] = useState(false);
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setEmail(e.target.value);
    console.log(email);
  };

  const handleDialog = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    console.log(email);
    if (emailRegex.test(email)) {
      setDialogIsOpen(true);
    } else {
      alert("email invalido");
    }
  };
  const handleClose = () => {
    setDialogIsOpen(false);
    setEmail("");
  };
  return (
    <div className=" flex justify-center min-h-screen text-[1rem] bg-Grey">
      <section
        hidden={dialogIsOpen}
        className="flex-col w-[375px] sm:w-[640px] lg:w-[904px]  bg-white sm:mt-10 sm:mb-10 sm:rounded-2xl pb-6   lg:flex lg:flex-row-reverse  lg:gap-8 sm:p-6 lg:items-start lg:max-h-[592px]"
      >
        <picture className="flex items-center justify-center ">
          <source
            media="(min-width: 1024px)"
            srcSet="./assets/images/illustration-sign-up-desktop.svg"
          />
          <source
            media="(min-width: 630px)"
            srcSet="./assets/images/illustration-sign-up-tablet.svg"
          />
          <img
            src="./assets/images/illustration-sign-up-mobile.svg"
            alt="signupimg"
          />
        </picture>

        <div
          className="
        pt-8 px-7 lg:flex lg:flex-col lg:justify-center"
        >
          <h1 className="font-bold text-4xl sm:text-6xl mb-5 lg:pt-8">
            Stay updated!
          </h1>
          <h2>Join 60,000+ product managers receiving monthly updates on:</h2>
          <ul className=" space-y-3 mt-5 mb-7">
            <li className="flex  gap-3">
              <img
                src="/assets/images/icon-success.svg"
                alt="icon-list"
                className="size-5"
              ></img>
              <p>Product discovery and building what matters</p>
            </li>
            <li className="flex gap-3">
              <img
                src="/assets/images/icon-success.svg"
                alt="icon-list"
                className="size-5"
              ></img>
              <p>Measuring to ensure updates are a success</p>
            </li>
            <li className="flex gap-3">
              <img
                src="/assets/images/icon-success.svg"
                alt="icon-list"
                className="size-5"
              ></img>
              <p>And much more!</p>
            </li>
          </ul>
          <form
            action=""
            className="flex flex-col relative"
            onSubmit={handleDialog}
          >
            <label
              htmlFor="email"
              className="font-bold text-[0.75rem] mb-2 sm:mt-3 lg:mt-0"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="email@company.com"
              value={email}
              className="border-[1px] border-Grey rounded-md p-3 invalid:bg-Red/50 invalid:text-Red/90 peer focus:invalid:outline-Red"
              onChange={handleEmail}
            />
            <p className="text-Red font-bold text-[0.75rem] absolute top-0 right-0 hidden peer-invalid:block">
              Invalid email
            </p>
            <input
              type="submit"
              className="mt-6 bg-Blue-800  text-Rose-50 p-2 rounded-md hover:bg-linear-65 from-pink-600/90 to-orange-500 hover:shadow-lg hover:shadow-Red sm:mt-12 sm:py-4 lg:mt-6"
              value={"Subscribe to monthly newsletter"}
            />
          </form>
        </div>
      </section>
      {dialogIsOpen && (
        <dialog
          open
          className="w-[375px] min-h-screen inset-0 m-auto  space-y-6 sm:space-y-4 p-6 text-Blue-800 pt-26 sm:p-10 sm:w-[370px] sm:min-h-0 sm:rounded-3xl"
        >
          <img
            src="/assets/images/icon-success.svg"
            alt="icon-list"
            className="size-12"
          ></img>
          <h2 className="font-bold text-4xl mt-10 sm:mt-6 ">
            Thanks for subscribing!
          </h2>
          <p className="text-[0.8rem]">
            A confirmation email has been sent to{" "}
            <span className="font-bold">{email}</span>. Please open it and click
            the button inside to confirm your subscription.
          </p>
          <button
            className="w-full mt-80 sm:mt-4 sm:mb-2 bg-Blue-800 text-[0.9rem] text-Rose-50 p-2 rounded-md hover:bg-linear-65 from-pink-600/90 to-orange-500 hover:shadow-lg hover:shadow-Red"
            onClick={handleClose}
          >
            Dismiss message
          </button>
        </dialog>
      )}
    </div>
  );
}

export default App;
