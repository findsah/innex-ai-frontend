import { createSlice } from '@reduxjs/toolkit';
// utils
import axiosInstance from '../../utils/axios';

const dummyJson = [
  {
    title: 'What is the guidance on waste water management?',
    description:
      'Safe and sustainable management of healthcare waste does not specifically cover guidance on waste water management in NHS hospitals. This guidance primarily focuses on the management of healthcare waste, e.g., ...',
    linkText: 'Health Technical Memorandum 07-01',
    link: 'https://www.england.nhs.uk/wp-content/uploads/2021/05/B2159iii-health-technical-memorandum-07-01.pdf#page=12.0'
  },
  {
    title: 'How to effectively conserve water?',
    description:
      'To effectively manage hazardous waste, it is important to follow the waste duty of care code of practice provided by Defra. This includes taking practical measures to ensure that the waste is handled by authorized persons...',
    linkText: 'Health Technical Memorandum 07-01',
    link: 'https://www.england.nhs.uk/wp-content/uploads/2021/05/B2159iii-health-technical-memorandum-07-01.pdf#page=12.0'
  },
  {
    title: 'What is the net zero carbon target of the NHS?',
    description:
      'The NHS net zero target is to achieve net zero emissions by 2040 for the emissions directly controlled by the healthcare sector (NHS Carbon Footprint) and by 2045 for the emissions that the healthcare sector can...',
    linkText: 'Net Zero Building Standard',
    link: 'https://www.england.nhs.uk/wp-content/uploads/2021/05/B2159iii-health-technical-memorandum-07-01.pdf#page=12.0'
  },
  {
    title: 'What steps do I need to follow to replace LEDs? ',
    description:
      'During the LED replacement process, it is recommended to follow these steps:1. Understand your energy use: Assess your current lighting system, including the type of lamps and...  ',
    linkText: 'Health Technical Memorandum 07-01',
    link: 'https://www.england.nhs.uk/wp-content/uploads/2021/05/B2159iii-health-technical-memorandum-07-01.pdf#page=12.0'
  }
];

// ----------------------------------------------------------------------

const initialState = {
  isLoading: false,
  msgListLoading: false,
  msgSearchLoading: false,
  isChatListLoading: false,
  error: false,
  chatList: [],
  singleChat: null,
  sortBy: null,
  chatFilters: [],
  CATEGORY_OPTION: [],
  DOMAIN_OPTION: [],
  SUBDOMAIN_OPTION: [],
  DOCUMENT_OPTION: [],
  conversation: [],
  CHART_CARD_JSON: dummyJson
};

const slice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    // START LOADING
    startLoading(state) {
      state.isLoading = true;
    },

    // START LOADING
    startChatRespLoading(state) {
      state.msgListLoading = true;
    },

    // START LOADING
    startChatListLoading(state) {
      state.isChatListLoading = true;
    },

    // START LOADING
    startChatSearchLoading(state) {
      state.msgSearchLoading = true;
    },

    // HAS ERROR
    hasError(state, action) {
      state.isLoading = false;
      state.error = action.payload;
    },

    // GET Chat List
    getChatsSuccess(state, action) {
      state.isChatListLoading = false;
      state.chatList = action.payload;
    },

    // GET Single Chat
    getSingleChatSuccess(state, action) {
      state.msgSearchLoading = false;
      state.CHART_CARD_JSON = [];
      state.singleChat = action.payload?.res;
      const newArr = [...state.conversation];

      const obj1 = {
        content: action.payload?.qst,
        role: 'user'
      };
      const sourcesArr = action.payload?.res?.titles?.map((item, index) => ({
        title: item,
        url: action.payload?.res?.urls[index],
        page: action.payload?.res?.pages[index],
        date: action.payload?.res?.publication_dates[index]
      }));

      const obj2 = {
        content: action.payload?.res?.answer,
        follow_up_questions: action.payload?.res?.follow_up_questions,
        titles: action.payload?.res?.titles,
        urls: action.payload?.res?.urls,
        pages: action.payload?.res?.pages,
        publication_dates: action.payload?.res?.publication_dates,
        sources: sourcesArr,
        role: 'assistant'
      };
      newArr.push(obj1, obj2);
      state.conversation = newArr;
    },

    // GET Single Chat
    getFeedBack(state, action) {
      state.isLoading = false;
      // state.conversation = action.payload;
    },

    // GET Single Chat
    getSpecificChatSuccess(state, action) {
      state.msgListLoading = false;
      state.CHART_CARD_JSON = [];
      state.conversation = action.payload;
    },

    // GET Single Chat
    newChatSuccess(state, action) {
      state.msgListLoading = false;
      state.singleChat = action.payload;
    },

    // get chat filters
    chatFiltersSuccess: (state, { payload }) => {
      const value1 = payload?.data['Document Category'];
      const value2 = payload?.data['Document Sub-Domain'];
      const value3 = payload?.data['Sub-Domains'];
      const value4 = payload?.data.Reference;
      state.CATEGORY_OPTION = value1;
      state.DOMAIN_OPTION = value2;
      state.SUBDOMAIN_OPTION = value3;
      state.DOCUMENT_OPTION = value4;
      // state.chatFilters = payload;
    },

    // GET Single Chat
    handleClearChat: (state, { payload }) => {
      state.conversation = [];
      state.CHART_CARD_JSON = dummyJson;
    },

    // GET chart Cards
    handleChatCards: (state, { payload }) => {
      state.CHART_CARD_JSON = payload;
    },

    // chat filters
    handleChatFilters: (state, { payload }) => {
      state.chatFilters = payload;
    },

    // chat selected
    handleSelectedChat: (state, { payload }) => {
      state.selectedChatId = payload;
    }
  }
});

// Reducer
export default slice.reducer;

// Actions
export const { handleClearChat, handleChatFilters, handleChatCards, handleSelectedChat } = slice.actions;

// ----------------------------------------------------------------------

export function getChats() {
  return async (dispatch) => {
    dispatch(slice.actions.startChatListLoading());
    try {
      const response = await axiosInstance.get(`chat_history`);
      dispatch(slice.actions.getChatsSuccess(response.data));
    } catch (error) {
      dispatch(slice?.actions?.hasError(error));
    }
  };
}

// ----------------------------------------------------------------------

export function getSingleChat(name) {
  return async (dispatch) => {
    dispatch(slice.actions.startChatRespLoading());
    try {
      const response = await axiosInstance.get('specific_chat', {
        params: { selected_session: name }
      });
      dispatch(slice.actions.getSpecificChatSuccess(response.data));
    } catch (error) {
      console.error(error);
      dispatch(slice?.actions?.hasError(error));
    }
  };
}
// ----------------------------------------------------------------------

export function newChat() {
  return async (dispatch) => {
    dispatch(slice.actions.startChatRespLoading());
    try {
      const response = await axiosInstance.get('new_chat');
      dispatch(slice.actions.newChatSuccess(response.data));
    } catch (error) {
      console.error(error);
      dispatch(slice?.actions?.hasError(error));
    }
  };
}
// ----------------------------------------------------------------------

export function getChatResponse(body) {
  return async (dispatch) => {
    dispatch(slice.actions.startChatSearchLoading());
    const fCategory = body?.category_filter?.filter((i) => i !== 'Source Category');
    const fDocument = body?.document_filter?.filter((i) => i !== 'Document');
    const fDomain = body?.domain_filter?.filter((i) => i !== 'Domain');
    const fReference = body?.reference_filter?.filter((i) => i !== 'Sub Domain');
    const newBody = {
      ...body,
      category_filter: fCategory,
      document_filter: fDocument,
      domain_filter: fDomain,
      reference_filter: fReference
    };
    try {
      const response = await axiosInstance.post(`chat_response`, newBody);
      dispatch(slice.actions.getSingleChatSuccess({ res: response.data, qst: body?.data?.detail[0]?.msg }));
    } catch (error) {
      console.error(error);
      dispatch(slice?.actions.hasError(error));
    }
  };
}

// ----------------------------------------------------------------------

export function sendFeedBack(body) {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.post(`post-feedback`, body);
      dispatch(slice.actions.getFeedBack(response));
    } catch (error) {
      console.error(error);
      dispatch(slice?.actions?.hasError(error));
    }
  };
}

// ----------------------------------------------------------------------

export function GetChatFilters(body) {
  return async (dispatch) => {
    try {
      const response = await axiosInstance.get(`filter`);
      dispatch(slice.actions.chatFiltersSuccess(response));
    } catch (error) {
      console.error(error);
      dispatch(slice?.actions?.hasError(error));
    }
  };
}
