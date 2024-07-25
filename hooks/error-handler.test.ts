import Sinon, { SinonStatic } from "sinon";
import { useErrorHandler } from "@hooks/error-handler";
import toast from "react-hot-toast";

const sinon: SinonStatic = require("sinon");
const chai = require("chai");
const expect = chai.expect;
let dispatchFake = sinon.fake();
jest.mock("../store/store", () => ({
  useAppDispatch: () => dispatchFake,
}));
function messagesWereCleared() {
  expect(dispatchFake.firstCall.firstArg.type).to.be.equals(
    "messages/clearMessages",
  );
}

function onlyBannerMessagesWereCleared() {
  expect(dispatchFake.firstCall.firstArg.type).to.be.equals(
    "messages/clearMessages",
  );
  expect(dispatchFake.callCount).to.be.equals(1);
}

function loadWasShown() {
  expect(dispatchFake.getCall(1).firstArg.type).to.be.equals(
    "site/setIsLoading",
  );
  expect(dispatchFake.getCall(2).firstArg.type).to.be.equals(
    "site/setIsLoading",
  );
  expect(dispatchFake.getCall(1).firstArg.payload).to.be.equals(true);
  expect(dispatchFake.getCall(2).firstArg.payload).to.be.equals(false);
}
describe("errorHandler", () => {
  let toastWarningFake: Sinon.SinonSpy<any[], any>,
    toastSuccessFake: Sinon.SinonSpy<any[], any>;
  beforeEach(() => {
    toastWarningFake = sinon.fake();
    toastSuccessFake = sinon.fake();
    dispatchFake = sinon.fake();
    sinon.replace(toast, "error", toastWarningFake);
    sinon.replace(toast, "success", toastSuccessFake);
  });
  afterEach(() => {
    sinon.restore();
  });
  it("default options, function value is returned if no error happens", async () => {
    const func = async () => "strawberries";
    expect(await useErrorHandler(func)()).to.be.equals("strawberries");
    onlyBannerMessagesWereCleared();
    expect(toastWarningFake.callCount).to.be.equals(0);
    expect(toastSuccessFake.callCount).to.be.equals(0);
  });
  it("default error results in a toast warning message", async () => {
    const func = () => {
      throw new Error("error message");
    };
    await useErrorHandler(func)();
    onlyBannerMessagesWereCleared();
    expect(toastWarningFake.callCount).to.be.equals(1);
    expect(toastWarningFake.firstCall.firstArg).to.be.equals("error message");
    expect(toastSuccessFake.callCount).to.be.equals(0);
  });
  it("when success message is passed, it is shown in toast by default", async () => {
    const func = async () => "";
    await useErrorHandler(func, { successMessage: "success is great" })();
    expect(dispatchFake.callCount).to.be.equals(1);
    expect(toastWarningFake.callCount).to.be.equals(0);
    expect(toastSuccessFake.firstCall.firstArg).to.be.equals(
      "success is great",
    );
    expect(toastSuccessFake.callCount).to.be.equals(1);
  });
  it("when error handler is passed, it is invoked ", async () => {
    const func = () => {
      throw new Error("error message");
    };
    const errorHandlerFake = sinon.fake();
    await useErrorHandler(func, { onErrorHandler: errorHandlerFake })();
    expect(toastWarningFake.callCount).to.be.equals(1);
    expect(toastSuccessFake.callCount).to.be.equals(0);
    expect(errorHandlerFake.callCount).to.be.equals(1);
    expect(errorHandlerFake.firstCall.firstArg.message).to.be.equals(
      "error message",
    );
  });
  it("when success alert type is passed, message is dispatched as success", async () => {
    const func = async () => undefined;
    await useErrorHandler(func, {
      successDisplay: "alert",
      successMessage: "success message",
    })();
    expect(dispatchFake.callCount).to.be.equals(2);
    expect(toastWarningFake.callCount).to.be.equals(0);
    expect(toastSuccessFake.callCount).to.be.equals(0);
    expect(dispatchFake.firstCall.firstArg.type).to.be.equals(
      "messages/clearMessages",
    );
    expect(dispatchFake.lastCall.firstArg.type).to.be.equals(
      "messages/addSuccess",
    );
    expect(dispatchFake.lastCall.firstArg.payload).to.be.equals(
      "success message",
    );
  });
  it("when error alert type is passed, error message is dispatched as banner", async () => {
    const func = async () => {
      throw new Error("error message");
    };
    await useErrorHandler(func, {
      errorDisplay: "alert",
    })();
    expect(dispatchFake.callCount).to.be.equals(2);
    expect(toastWarningFake.callCount).to.be.equals(0);
    expect(toastSuccessFake.callCount).to.be.equals(0);
    expect(dispatchFake.firstCall.firstArg.type).to.be.equals(
      "messages/clearMessages",
    );
    expect(dispatchFake.lastCall.firstArg.type).to.be.equals(
      "messages/addError",
    );
    expect(dispatchFake.lastCall.firstArg.payload).to.be.equals(
      "error message",
    );
  });
  it("loader is shown when showLoader is passed on a success", async () => {
    const func = async () => undefined;
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(dispatchFake.callCount).to.be.equals(3);
    expect(toastWarningFake.callCount).to.be.equals(0);
    expect(toastSuccessFake.callCount).to.be.equals(0);
    messagesWereCleared();
    loadWasShown();
  });

  it("loader is shown when showLoader is passed on a failure", async () => {
    const func = () => {
      throw new Error("error message");
    };
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(dispatchFake.callCount).to.be.equals(3);
    expect(toastWarningFake.callCount).to.be.equals(1);
    expect(toastSuccessFake.callCount).to.be.equals(0);
    messagesWereCleared();
    loadWasShown();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals("error message");
  });

  it("e.message is shown as error message", async () => {
    const func = () => {
      throw new Error("plain error message");
    };
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals(
      "plain error message",
    );
  });

  it("e.data.message is shown as error message", async () => {
    const func = () => {
      throw Object.assign(new Error(), { data: { message: "e.data.message" } });
    };
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals("e.data.message");
  });

  it("e.data.error is shown as error message", async () => {
    const func = () => {
      throw Object.assign(new Error(), { data: { error: "e.data.error" } });
    };
    await useErrorHandler(func, {})();
    onlyBannerMessagesWereCleared();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals("e.data.error");
  });
  it("e.data.error[0] is shown as error message", async () => {
    const func = () => {
      throw Object.assign(new Error(), {
        data: { error: ["e.data.error[0]"] },
      });
    };
    await useErrorHandler(func, {})();
    onlyBannerMessagesWereCleared();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals("e.data.error[0]");
  });
  it("e.data.error[0].message is shown as error message", async () => {
    const func = () => {
      throw Object.assign(new Error(), {
        data: { error: [{ message: "e.data.error[0].message" }] },
      });
    };
    await useErrorHandler(func, {})();
    onlyBannerMessagesWereCleared();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals(
      "e.data.error[0].message",
    );
  });
  it("e.response.data.message is shown", async () => {
    const func = () => {
      throw Object.assign(new Error(), {
        response: { data: { message: "e.response.data.message" } },
      });
    };
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals(
      "e.response.data.message",
    );
  });
  it("e.response.data.message is preferred as it's deeper", async () => {
    const func = () => {
      throw Object.assign(new Error(), {
        message: "higher level message",
        response: {
          data: { message: "e.response.data.message" },
        },
      });
    };
    await useErrorHandler(func, {
      showLoader: true,
    })();
    expect(toastWarningFake.firstCall.firstArg).to.be.equals(
      "e.response.data.message",
    );
  });
});
