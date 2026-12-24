import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          <div className="flex items-center justify-center bg-red-500">
            <h1>Past paper popper</h1>
          </div>
          <div className="flex flex-row flex-1">
            <div className="flex flex-col flex-1 bg-blue-500">
              <ul>
                <li>one</li>
                <li>two</li>
                <li>three</li>
              </ul>
            </div>
            <div className="flex flex-col flex-1 bg-green-500">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Expedita commodi cupiditate repellat blanditiis nostrum odio similique quae velit dolorum praesentium autem explicabo, quas quasi optio alias aliquid aperiam sequi molestiae.
              Minus recusandae nisi in accusamus explicabo modi aut voluptas porro reiciendis? Saepe sed dignissimos eligendi eos ullam, modi fugiat at reprehenderit vero mollitia porro asperiores laborum doloremque aut reiciendis placeat.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
