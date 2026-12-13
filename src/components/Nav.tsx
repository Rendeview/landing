import { A, useLocation } from "@solidjs/router";
import Nav_Search from "./Nav_Search";

export default function Nav() {
  // const location = useLocation();
  // const active = (path: string) =>
  //   path == location.pathname ? "border-sky-600" : "border-transparent hover:border-sky-600";
  // return (
  //   <nav class="bg-sky-800">
  //     <ul class="container flex items-center p-3 text-gray-200">
  //       <li class={`border-b-2 ${active("/")} mx-1.5 sm:mx-6`}>
  //         <a href="/">Home</a>
  //       </li>
  //       <li class={`border-b-2 ${active("/about")} mx-1.5 sm:mx-6`}>
  //         <a href="/about">About</a>
  //       </li>
  //     </ul>
  //   </nav>
  // );
  return(
    <nav class="bg-white border-gray-200 px-4 lg:px-6 py-2.5 dark:bg-white-800">
            <div class="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
                <A href="/" class="flex items-center">
                    <img src="/logo/logo_rendeview_trns.jpg" class="mr-3 h-6 sm:h-9" alt="rendeview logo Logo" />
                    {/*<span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white">Flowbite</span>*/}
                </A>
                <div class="flex items-center lg:order-2">
                    <button data-collapse-toggle="mobile-menu-2" type="button" class="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="mobile-menu-2" aria-expanded="false">
                        <span class="sr-only">Open main menu</span>
                        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg>
                        <svg class="hidden w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                    </button>
                </div>
                <div class="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
                    <ul class="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                        <li>
                          <Nav_Search/>
                        </li>
                        <li>
                            <A href="/events" class="block py-2 pr-4 pl-3 text-gray-700 border-b border-gray-100 hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700" aria-current="page">Events</A>
                        </li>
                        <li>
                            <A href="/create" class="block py-2 pr-4 pl-3 text-gray-700 border-b border-gray-100 hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">Create</A>
                        </li>
                        <li>
                            <A href="/" class="block py-2 pr-4 pl-3 text-gray-700 border-b border-gray-100 hover:bg-gray-100 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">About</A>
                            {/* <a href="#" class="block py-2 pr-4 pl-3 text-gray-700 border-b border-gray-100 hover:bg-gray-500 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-white dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">About</a> */}
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
  );
}
