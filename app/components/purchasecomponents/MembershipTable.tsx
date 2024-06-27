import React from 'react';
import styles from './MembershipTable.module.css';
import { featureList, membershipTypeList } from './MembershipOptions';

// Helper function to get the feature description by ID
const getFeatureDescription = (id: number): string => {
    const feature = featureList.find(f => f.ID === id);
    return feature ? feature.Description : '';
};

const MembershipTable: React.FC = () => {
    return (
        <>
            <div className={styles.tableContainer}>
                <h2 className={styles.h2}>Review and Choose the Right Plan for You</h2>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th className={styles.tableName}>Member<br />Options</th>
                            {Object.keys(membershipTypeList).map((key, index) => (
                                <th key={index}>{key} <br /> {membershipTypeList[+key].price}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {featureList.map((feature, index) => (
                        <tr key={index}>
                            <td className={styles.feature}>{feature.Description}</td>
                            {Object.keys(membershipTypeList).map((key, index) => (
                                <td key={index}>
                                    {membershipTypeList[+key].featurekeys.split(',').includes(feature.ID.toString()) ? (
                                        <span>&#10003;</span>
                                    ) : (
                                        <span>&#9744;</span>
                                    )}
                                </td>
                            ))}
                        </tr> 
                       ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default MembershipTable;
