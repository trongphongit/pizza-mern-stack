import SummaryApi from "../common/SummaryApi";
import Axios from "../utils/Axios";

const fetchUserDetails = async () => {
  try {
    const response = await Axios({
      ...SummaryApi.userDetails,
    });
    return response;
  } catch (error) {
    console.log(error);
  }
};
export default fetchUserDetails;
