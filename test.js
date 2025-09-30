const fs = require("fs");

(async () => {
  const dateFormat = (await import("dateformat")).default;

  fs.readdir("./myfiles", (err, files) => {
    if (err) {
      console.error("Error reading directory:", err);
      return;
    }

    files.forEach((file) => {
      if (/-09-/.test(file)) {
        const aa = file.substring(0, file.indexOf('.'));
        console.log(file, dateFormat(aa, 'dddd, mmmm dS, yyyy'));
      }
    });
  });
})();