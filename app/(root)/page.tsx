import HeaderBox from "@/components/HeaderBox";
import RightSidebar from "@/components/RightSidebar";
import TotalBalanceBox from "@/components/TotalBalanceBox";
import { getCurrentUser } from "@/lib/actions/auth.actions";
import React from "react";

async function Home() {
  
   const loggedIn = await getCurrentUser();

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
        user={loggedIn!}
        banks={[
          {
            currentBalance: 399.39,
            $id: "12",
            accountId: "1",
            bankId: "2",
            accessToken: "2",
            fundingSourceUrl: "url",
            userId: "dbj",
            shareableId: "uw",
            id: "we",
            availableBalance: 20,
            officialName: "we",
            mask: "we",
            institutionId: 'sting',
            name: 'Gihu',
            type: 'sting',
            subtype: 'sting',
            appwriteItemId: 'sting',
          },
        ]}
        transactions={[]}
      />
    </section>
  );
}

export default Home;
