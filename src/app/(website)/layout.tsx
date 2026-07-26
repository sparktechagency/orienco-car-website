import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { SSRFetch } from "@/components/common/SSRFetch";
import { ApiResponse, ContactInfoData } from "@/types";

const WebsiteLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">{children}</div>
      <SSRFetch<ApiResponse<ContactInfoData>> endpoint="/contact/info?platform=carRental">
        {(response) => <Footer contactData={response?.data} />}
      </SSRFetch>
    </div>
  );
};

export default WebsiteLayout;

