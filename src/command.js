import yargs, { argv } from "yargs";
import { hideBin } from "yargs/helpers";

yargs(hideBin(process.argv))
  .command("curl <url></url>", "fetch the content of the url", () => {
    console.info(argv);
  })
  .demandCommand()
  .parse();
