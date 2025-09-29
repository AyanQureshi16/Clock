 setInterval(function () {
            var currentTime = new Date();
            var hour = currentTime.getHours();
            var minutes = currentTime.getMinutes();
            var seconds = currentTime.getSeconds();
            
            // Fixed your AM/PM logic
            var hourFormat = "pm";
            if (hour < 12) {
                hourFormat = "am";
            }

            // Convert to 12-hour format for display
            var displayHour = hour;
            if (hour > 12) {
                displayHour = hour - 12;
            } else if (hour === 0) {
                displayHour = 12;
            }
            
            // Add leading zeros
            var formattedHour = displayHour.toString().padStart ? displayHour.toString().padStart(2, '0') : ('0' + displayHour).slice(-2);
            var formattedMinutes = minutes.toString().padStart ? minutes.toString().padStart(2, '0') : ('0' + minutes).slice(-2);
            var formattedSeconds = seconds.toString().padStart ? seconds.toString().padStart(2, '0') : ('0' + seconds).slice(-2);
            
            // Update the UI elements
            document.getElementById('timeDisplay').innerHTML = 
                formattedHour + '<span class="separator">.</span>' + formattedMinutes + '<span class="separator">.</span>' + formattedSeconds;
            
            document.getElementById('hours').textContent = formattedHour;
            document.getElementById('minutes').textContent = formattedMinutes;
            document.getElementById('seconds').textContent = formattedSeconds;
            document.getElementById('ampm').textContent = hourFormat.toUpperCase();
            
            // Update date display
            var options = { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            };
            document.getElementById('dateDisplay').textContent = 
                currentTime.toLocaleDateString('en-US', options);
        }, 1000);