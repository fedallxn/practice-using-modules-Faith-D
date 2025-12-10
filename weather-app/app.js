const yargs = require(`yargs`);
const chalk = require(`chalk`);
const argv = yargs((process.argv).slice(2)).parse(); //removes the first two indices in the array

if (argv.city === "") { //Edge Case: If the user doesn't type one of the 3 cities
    console.log(chalk.bgYellow(`Not a City. Please Type: 'St. Louis', 'New York', or 'Seattle'.`));
} else if (argv.city === `St. Louis`) {
    console.log(chalk.bgBlue(`St. Louis:`), chalk.yellowBright(`Temperature is at a brisk 48 degrees fahrenheit with a small wind advisory. Stay inside folks!`));
} else if (argv.city === `New York`) {
    console.log(chalk.bgRed(`New York:`), chalk.whiteBright(`Clear skies with a high of 33 degrees fehrenheit. No snow today, but it looks like there's a 60% chance tomorrow. Don't forget to bundle up!`));
} else if (argv.city === `Seattle`) {
    console.log(chalk.bgMagenta('Seattle:'), chalk.greenBright(`Forecast calls for continuous showers throughout the day into tomorrow. Make sure to bring an umbrella!`));
}


/*Written Response: 
1. What is the purpose of a package.json in managing dependencies?
        The package.json contains all of the libraries that are REQUIRED for the project to run, which is why it's known as a dependency. It allows for package managers,
        like npm, to automatically update and install these libraries so that everything stays consistent throughout the project.
2. Why should the node_modules NOT be included in the version control?
        Something I immediately noticed when I installed both yargs and chalk, is that they included all of the files inclued to make that module. This includes the README,
        iits own package.json, etc. All of these don't need to be included when we push the main code to the main repository, thus they should NOT be included in the version
        control. Plus, it just clutters up your repository!
3. How does npm install reinstall dependencies? How is this important to collaberative projects?
        First you need to delete the node_modules you currently have, but then the npm install goes through your dependencies in the package.json and resinstalls them with 
        the most up-to-date version of the library. It's important in collaborative projects because, any team member who clones the repository to their computer, will 
        automatically have the most updated version of those dependencies. And best practice is to clone to the repository every time before you start working on it (at least
        thats what I think I remember Mike telling us?)   
*/








