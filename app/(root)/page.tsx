import HeaderBox from "@/components/HeaderBox";
import RightSidebar from "@/components/RightSidebar";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import React from "react";

function Home() {
  const loggedIn = {
    $id: "string",
    email: "string@gmail.com",
    userId: "string",
    dwollaCustomerUrl: "string",
    dwollaCustomerId: "string",
    firstName: "GIHU",
    lastName: "IG ",
    name: "string",
    address1: "string",
    city: "string",
    state: "string",
    postalCode: "string",
    dateOfBirth: "string",
    ssn: "",
  };
  return (
    <section className="home">
      <div className="home-content">
        <header className="home-header">
          <HeaderBox
            type="greeting"
            title="welcome"
            user={loggedIn?.firstName || "Guest"}
            subtext="Access and manage your account and transactions efficiently. "
          />
          <TotalBalanceBox
            accounts={[]}
            totalBanks={1}
            totalCurrentBalance={1250.56}
          />
        </header>
        RECENT TRANSACTOIONS
      </div>
      <RightSidebar
        user={loggedIn}
        banks={[
          {
            appwriteItemId: "j",
            name: "New user",
            mask: "123",
            currentBalance: "1290",
          },
          {
            appwriteItemId: "j",
            name: "New user",
            mask: "123",
            currentBalance: "1290",
          },
        ]}
        transactions={[]}
      />
    </section>
  );
}

export default Home;
