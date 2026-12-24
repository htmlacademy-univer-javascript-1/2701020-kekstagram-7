function checkStringLength(string, maxLength) {
  return string.length <= maxLength;
}

function isPalindrome(string) {
  const normalizedString = string.replaceAll(' ', '').toLowerCase();
  let reversedString = '';

  for (let i = normalizedString.length - 1; i >= 0; i--) {
    reversedString += normalizedString[i];
  }

  return normalizedString === reversedString;
}

function getNumber(string) {
  const digits = String(string).replace(/\D/g, '');
  return digits === '' ? NaN : Number(digits);
}

function getTimeInMinutes(time) {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function isMeetingFits(startWork, endWork, startMeeting, meetingDuration) {
  const startWorkMinutes = getTimeInMinutes(startWork);
  const endWorkMinutes = getTimeInMinutes(endWork);
  const startMeetingMinutes = getTimeInMinutes(startMeeting);
  const endMeetingMinutes = startMeetingMinutes + meetingDuration;

  return startMeetingMinutes >= startWorkMinutes &&
    endMeetingMinutes <= endWorkMinutes;
}
export {
  checkStringLength,
  isPalindrome,
  getNumber,
  isMeetingFits
};
