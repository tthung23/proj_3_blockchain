import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    // Make your wallet the owner so you can call withdraw().
    try {
      await env.execute(riggedRoll, {
        functionName: "transferOwnership",
        args: ["0x8Fd012cD4ae299C20129b7ef0b935199aEF325AB"],
        account: env.namedAccounts.deployer,
      });
    } catch (err) {
      console.log(err);
    }
  },
  { tags: ["RiggedRoll"] },
);