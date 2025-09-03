
 function formValidate() {
    // For demo: Require at least first name and problem description
    return $("#fName").val().trim() !== "" && $("#probDesc").val().trim() !== "";
  }

  $(document).ready(function () {
    // Submit button click event
    $("#btnSubmit").click(function (event) {
      if (formValidate()) {
        let timestamp = new Date().toLocaleString();

        $("#message").html(
          "<p>Form submitted successfully at " + timestamp + "</p>"
        );

        // Dim the element that triggered event
        $(event.target).css("opacity", "0.5");

        // Simulate sending data
        console.log("Form data would be sent to server here.");
      } else {
        $("#message").html("<p style='color:red'>Error: Please fill required fields.</p>");
        $("#ticketForm")[0].reset();
      }
    });

    // Hover effect for Submit button
    $("#btnSubmit").hover(
      function () {
        $(this).css({
          "color": "red",
          "font-weight": "bold"
        });
      },
      function () {
        $(this).css({
          "color": "black",
          "font-weight": "normal"
        });
      }
    );
  });