import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { designerStateStorageKey } from "@/hooks/useDesignerState";
import { clearRecommendationFlow, requirementsDraftStorageKey } from "@/services/creationSession";
import {
  currentHamperIdKey,
  currentHamperNameKey,
  personalisationStorageKey,
} from "@/services/personalisation";
import { currentQuotationIdKey } from "@/services/quotation";

export function StartNewHamperPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.sessionStorage.removeItem(requirementsDraftStorageKey);
    clearRecommendationFlow();
    window.sessionStorage.removeItem(designerStateStorageKey);
    window.sessionStorage.removeItem(personalisationStorageKey);
    window.sessionStorage.removeItem(currentHamperIdKey);
    window.sessionStorage.removeItem(currentHamperNameKey);
    window.sessionStorage.removeItem(currentQuotationIdKey);
    navigate("/create/requirements", { replace: true });
  }, [navigate]);

  return null;
}
