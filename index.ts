//initialize light client that talks to the blockchain throught papi(start)


import { start } from "polkadot-api/smoldot";
import { getSmProvider } from "polkadot-api/sm-provider";
import { chainSpec } from "polkadot-api/chains/polkadot";
import { createClient } from "polkadot-api";
import { dot } from "@polkadot-api/descriptors";

const ACCOUNT_ADDRESS = "15oF4uVJwmo4TdGW7VfQxNLavjCXviqxT9S1MgbjMNHr6Sp5";


async function main (){
    //initialize the light client
    const smoldot = start();

    //we need to talk to the light clients /nodes
    const chain = getSmProvider(smoldot.addChain( {chainSpec}));

    //create a PAPI client 
    const client = createClient(chain);

    //apis (how we get the state of our API)
    const api = client.getTypedApi(dot);
    //Querrying thr state of our blockchain
    const accountDetails = await api.query.Balances.Account.getValue(ACCOUNT_ADDRESS);
    //on the blockchain balances are represented as the smallest currency. if i have 1 dot on my wallet it's 1*10^10 so we need to convert that into a value that users can understand.

    //getting the free balance from our account.#
    const freeBal =  accountDetails.free;
    const DOT_DECIMALS = 10;
    const freeINDOT = Number(freeBal) / Math.pow(10, DOT_DECIMALS);
    console.log(`The current free balance is ${freeINDOT}`);


}
main();
console.log("Hello via Bun!");