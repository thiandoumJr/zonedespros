import * as Contacts from 'expo-contacts';
import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('pros.db'); // Open/create your database


export const initDb = () => {
        db.withTransactionSync(() => {
            db.runSync(
                'CREATE TABLE IF NOT EXISTS pros (id INTEGER PRIMARY KEY AUTOINCREMENT, contactId TEXT UNIQUE, displayName TEXT, phoneNumber TEXT);',
                [],
                () => console.log('Pros table created successfully or already exists.'),
                (_, error) => console.error('Error creating pros table:', error)
            );
        });
       
    };

export const loadSelectedProsFromDb = () => {
        const rows = db.getAllSync('SELECT * FROM pros');
        const loadedPros = rows.map(row => row.contactId);
        //console.log(loadedPros);

        return loadedPros;
};

export const loadContacts = async () => {
        const { data } = await Contacts.getContactsAsync({
            fields: [Contacts.Fields.Emails, Contacts.Fields.PhoneNumbers],
        });

        if (data.length > 0) {
            // Filter out contacts without a phone number to make selection meaningful
            const contactsWithPhone = data.filter(contact =>
                contact.phoneNumbers && contact.phoneNumbers.length > 0
            );

            //console.log("èèèèèèèèèèèèèèèèèèèèèèèèèè");
            //console.log(contactsWithPhone);
            // Sort contacts alphabetically for a better user experience
            contactsWithPhone.sort((a, b) => {
                const nameA = a.name ? a.name.toUpperCase() : '';
                const nameB = b.name ? b.name.toUpperCase() : '';
                if (nameA < nameB) return -1;
                if (nameA > nameB) return 1;
                return 0;
            });

            return contactsWithPhone;
        }

        return [];
};

export const deleteContactOnDb = (contactId) => {
    db.withTransactionSync(() => {
        db.runSync(
            'DELETE FROM pros WHERE contactId = ?;',
            [contactId]
        );
    });
};


export const insertContactOnDb = (contact) => {
    db.withTransactionSync(() => {
        db.runSync(
            'INSERT INTO pros (contactId, displayName, phoneNumber) VALUES (?, ?, ?)',
            [contact.id, contact.name, contact.phoneNumbers[0]?.number || '']
        );
    });
};